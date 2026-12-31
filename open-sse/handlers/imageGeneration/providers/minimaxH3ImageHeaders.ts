// Only inspect the container headers. The request preparer is synchronous and must
// never fetch a reference, decode its pixels, or start a provider transport.
type Dimensions = { width: number; height: number };
const PNG_HEADER = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");

// Only the final quartet can carry padding. Check its encoding without
// materializing a second Base64 copy of a potentially multi-megabyte image.
export function isCanonicalImageBase64(value: string): boolean {
  if (!value.length || value.length % 4 || /[^a-zA-Z0-9+/]/u.test(value.slice(0, -4))) return false;
  const tail = value.slice(-4);
  return Buffer.from(tail, "base64").toString("base64") === tail;
}

function jpeg(data: Buffer): Dimensions | undefined {
  if (data[0] !== 0xff || data[1] !== 0xd8) return;
  for (let offset = 2; offset + 4 <= data.length && data[offset] === 0xff;) {
    const marker = data[offset + 1];
    if (marker === 0xff) {
      offset++;
      continue;
    }
    if (marker === 0xda || marker === 0xd9) return;
    const length = data.readUInt16BE(offset + 2);
    if (length < 2 || offset + 2 + length > data.length) return;
    // All start-of-frame markers carry the same precision/height/width fields.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      if (length < 8) return;
      return { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
}

function webp(data: Buffer): Dimensions | undefined {
  if (data.toString("latin1", 0, 4) !== "RIFF" || data.toString("latin1", 8, 12) !== "WEBP") return;
  const chunk = data.toString("latin1", 12, 16);
  if (chunk === "VP8L" && data.length >= 25 && data[20] === 0x2f) {
    const bits = data.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  if (data.length < 30) return;
  if (chunk === "VP8X") {
    return { width: 1 + data.readUIntLE(24, 3), height: 1 + data.readUIntLE(27, 3) };
  }
  if (chunk === "VP8 " && data.readUIntBE(23, 3) === 0x9d012a) {
    return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
  }
}

// ISO BMFF boxes are length-prefixed. Walk the property hierarchy instead of
// looking for arbitrary "ispe" strings inside compressed media or user metadata.
function* boxes(data: Buffer) {
  for (let pos = 0; pos + 8 <= data.length;) {
    let size = data.readUInt32BE(pos) || data.length - pos;
    const header = size === 1 ? 16 : 8;
    if (header === 16) {
      // The 64 MiB request limit rules out a nonzero high word.
      if (pos + header > data.length || data.readUInt32BE(pos + 8) !== 0) return;
      size = data.readUInt32BE(pos + 12);
    }
    if (size < header || size > data.length - pos) return;
    yield {
      type: data.toString("latin1", pos + 4, pos + 8),
      bytes: data.subarray(pos + header, pos + size),
    };
    pos += size;
  }
}

function box(data: Buffer, type: string) {
  for (const item of boxes(data)) {
    if (item.type === type) return item.bytes;
  }
}

function associatedExtent(indices: Buffer, indexBytes: number, extents: Map<number, Dimensions>) {
  const mask = indexBytes === 1 ? 0x7f : 0x7fff;
  for (let offset = 0; offset < indices.length; offset += indexBytes) {
    const extent = extents.get(indices.readUIntBE(offset, indexBytes) & mask);
    if (extent) return extent;
  }
}

// A HEIF can also describe thumbnails, tiles or other photos. Resolve the
// primary item (pitm) to its own spatial extent via the ipma associations.
function primaryExtent(pitm: Buffer, ipma: Buffer, extents: Map<number, Dimensions>) {
  const primaryBytes = pitm[0] === 0 ? 2 : 4;
  if (pitm.length < 4 + primaryBytes || ipma.length < 8) return;
  const primary = pitm.readUIntBE(4, primaryBytes);
  const itemBytes = ipma[0] === 0 ? 2 : 4;
  const indexBytes = ipma[3] & 1 ? 2 : 1;
  const count = ipma.readUInt32BE(4);
  let offset = 8;
  for (let i = 0; i < count; i++) {
    if (offset + itemBytes >= ipma.length) return;
    const item = ipma.readUIntBE(offset, itemBytes);
    offset += itemBytes;
    const associations = ipma[offset++];
    const end = offset + indexBytes * associations;
    if (end > ipma.length) return;
    if (item === primary) {
      return associatedExtent(ipma.subarray(offset, end), indexBytes, extents);
    }
    offset = end;
  }
}

function isHeifContainer(data: Buffer): boolean {
  if (data.toString("latin1", 4, 8) !== "ftyp") return false;
  const ftyp = box(data, "ftyp");
  if (
    !ftyp ||
    ftyp.length < 8 ||
    !/^(?:hei[cfmsx]|hev[cmsx]|mif1|msf1)$/.test(ftyp.toString("latin1", 0, 4))
  ) {
    return false;
  }
  for (let pos = 8; pos + 4 <= ftyp.length; pos += 4) {
    if (/^avi[fs]$/.test(ftyp.toString("latin1", pos, pos + 4))) return false;
  }
  return true;
}

function heif(data: Buffer): Dimensions | undefined {
  if (!isHeifContainer(data)) return;
  const meta = box(data, "meta")?.subarray(4);
  const properties = meta && box(meta, "iprp");
  const container = properties && box(properties, "ipco");
  if (!meta || !properties || !container) return;
  const extents = new Map<number, Dimensions>();
  let index = 0;
  for (const { type, bytes } of boxes(container)) {
    if (++index > 0x7fff) return;
    if (type !== "ispe" || bytes.length !== 12) continue;
    extents.set(index, { width: bytes.readUInt32BE(4), height: bytes.readUInt32BE(8) });
  }
  const pitm = box(meta, "pitm");
  const ipma = box(properties, "ipma");
  if (pitm && ipma) return primaryExtent(pitm, ipma, extents);
  if (extents.size === 1) return extents.values().next().value;
}

function dimensions(data: Buffer, mime: string): Dimensions | undefined {
  switch (mime) {
    case "image/png":
      if (data.length < 24 || !data.subarray(0, 16).equals(PNG_HEADER)) return;
      return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
    case "image/jpg":
    case "image/jpeg":
      return jpeg(data);
    case "image/webp":
      return webp(data);
    case "image/heic":
    case "image/heif":
      return heif(data);
  }
}

export function validH3Image(bytes: Uint8Array, mime: string): boolean {
  const size = dimensions(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), mime);
  if (!size) return false;
  const short = Math.min(size.width, size.height);
  const long = Math.max(size.width, size.height);
  return short >= 128 && long <= 8192 && long <= short * 4;
}
