/**
 * Container checks are deliberately metadata-only. Use positional reads on the caller's
 * open handle. The data stream and file offset stay untouched.
 * @typedef {import("node:fs/promises").FileHandle} FileHandle
 */

/** @param {boolean} ok */
function requireFormat(ok) {
  if (!ok) throw new Error("native_media_invalid");
}

/**
 * @param {FileHandle} handle
 * @param {number} size
 * @param {string} mime
 * @param {AbortSignal} [signal]
 * @returns {Promise<number>} duration in seconds
 */
export async function inspectMedia(handle, size, mime, signal) {
  requireFormat(Number.isSafeInteger(size) && size > 0);
  let page = Buffer.alloc(0);
  let start = -1;
  /** @param {number} offset @param {number} length */
  async function read(offset, length) {
    signal?.throwIfAborted();
    requireFormat(offset >= 0 && offset + length <= size && length <= 65536);
    if (offset < start || offset + length > start + page.length) {
      const data = Buffer.alloc(Math.min(65536, size - offset));
      for (let n = 0; n < data.length;) {
        const { bytesRead } = await handle.read(data, n, data.length - n, offset + n);
        requireFormat(bytesRead > 0);
        n += bytesRead;
      }
      start = offset;
      page = data;
    }
    return page.subarray(offset - start, offset - start + length);
  }
  if (mime === "audio/mpeg") return inspectMp3(read, size);
  requireFormat(mime === "video/mp4");
  return inspectMp4(read, size);
}

/** @typedef {(offset:number,length:number)=>Promise<Buffer>} Read */

/** Count the samples in each frame header, including variable bit rate streams.
 * @param {Read} read @param {number} size
 */
async function inspectMp3(read, size) {
  const header = await read(0, 10);
  let offset = 0;
  if (header.toString("latin1", 0, 3) === "ID3") {
    requireFormat(header[3] >= 2 && header[3] <= 4 && !header.subarray(6).some((n) => n >= 128));
    offset = 10 + header.subarray(6).reduce((result, n) => result * 128 + n, 0);
    if (header[3] === 4 && header[5] & 16) offset += 10;
  }
  const rates = [44100, 48000, 32000];
  const high = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  const low = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
  let hz = 0,
    samples = 0,
    frames = 0;
  while (offset < size) {
    const bytes = await read(offset, 4);
    if (size - offset === 128 && bytes.toString("latin1", 0, 3) === "TAG") break;
    const version = (bytes[1] >> 3) & 3;
    const rate = rates[(bytes[2] >> 2) & 3] / (version === 3 ? 1 : version === 2 ? 2 : 4);
    const kbps = (version === 3 ? high : low)[bytes[2] >> 4];
    requireFormat(
      bytes[0] === 255 &&
        (bytes[1] & 230) === 226 &&
        version !== 1 &&
        Boolean(kbps && rate) &&
        (!hz || rate === hz)
    );
    hz = rate;
    samples += version === 3 ? 1152 : 576;
    offset += Math.floor(((version === 3 ? 144000 : 72000) * kbps) / hz) + ((bytes[2] >> 1) & 1);
    requireFormat(++frames <= 2000000 && offset <= size);
  }
  requireFormat(frames >= 2);
  return samples / hz;
}

/** Traverse a bounded set of ISO BMFF box headers. Never load moov or mdat in full.
 * @param {Read} read @param {number} size
 */
async function inspectMp4(read, size) {
  let remaining = 4096,
    duration = 0;
  let brand = false,
    media = false,
    video = false;
  /** @param {number} start @param {number} end @param {string} parent */
  async function visit(start, end, parent) {
    for (let pos = start; pos < end;) {
      requireFormat(--remaining >= 0 && pos + 8 <= end);
      const header = await read(pos, 8);
      const type = header.toString("latin1", 4);
      const length = header.readUInt32BE();
      const content = pos + (length === 1 ? 16 : 8);
      const next =
        length === 0
          ? end
          : pos + (length === 1 ? Number((await read(pos + 8, 8)).readBigUInt64BE()) : length);
      requireFormat(next >= content && next <= end);
      if (type === "ftyp" && !parent) {
        requireFormat(
          !brand && next - content >= 8 && next - content <= 4096 && (next - content) % 4 === 0
        );
        const brands = await read(content, next - content);
        for (let i = 0; i < brands.length; i += 4) {
          if (
            i !== 4 &&
            /^(?:isom|iso[2-9]|mp4[12]|avc1|M4V )$/.test(brands.toString("latin1", i, i + 4))
          )
            brand = true;
        }
        requireFormat(brand);
      } else if (!parent && type === "mdat" && next > content) {
        media = true;
      } else if (
        (!parent && type === "moov") ||
        (parent === "moov" && type === "trak") ||
        (parent === "trak" && type === "mdia")
      ) {
        await visit(content, next, type);
      } else if (parent === "moov" && type === "mvhd") {
        const version = (await read(content, 1))[0];
        requireFormat(version <= 1 && !duration && next - content >= (version ? 32 : 20));
        const timing = await read(content + (version ? 20 : 12), version ? 12 : 8);
        const ticks = version ? Number(timing.readBigUInt64BE(4)) : timing.readUInt32BE(4);
        requireFormat(Number.isSafeInteger(ticks) && ticks > 0 && timing.readUInt32BE() > 0);
        duration = ticks / timing.readUInt32BE();
      } else if (parent === "mdia" && type === "hdlr") {
        requireFormat(next - content >= 12);
        if ((await read(content + 8, 4)).toString("latin1") === "vide") video = true;
      }
      pos = next;
    }
  }
  await visit(0, size, "");
  requireFormat(brand && media && video && duration > 0);
  return duration;
}
