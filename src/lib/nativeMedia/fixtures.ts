/** Generated silence with an ID3v2.3 title and three 128 kb/s MPEG-1 Layer III frames. */
export function mp3Fixture(): Buffer {
  const frame = Buffer.alloc(417);
  frame.writeUInt32BE(0xfffb9000);
  const title = Buffer.from("TIT2\0\0\0\x05\0\0\0Test", "latin1");
  const id3 = Buffer.from([73, 68, 51, 3, 0, 0, 0, 0, 0, title.length]);
  return Buffer.concat([id3, title, frame, frame, frame]);
}

function words(...values: number[]) {
  const result = Buffer.alloc(values.length * 4);
  values.forEach((value, index) => result.writeUInt32BE(value, index * 4));
  return result;
}

function box(type: string, ...contents: Buffer[]) {
  const data = Buffer.concat(contents);
  return Buffer.concat([words(8 + data.length), Buffer.from(type, "ascii"), data]);
}

const matrix = words(65536, 0, 0, 0, 65536, 0, 0, 0, 1 << 30);
const onePixel = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64"
);

function track(id: number, sample: Buffer, offset: number) {
  const video = id === 1;
  const ticks = video ? 1 : 8000;
  const header = box(
    "tkhd",
    words(7, 0, 0, id, 0, 1000, 0, 0, 0, video ? 0 : 1 << 24),
    matrix,
    words(video ? 65536 : 0, video ? 65536 : 0)
  );
  const mdhd = box("mdhd", words(0, 0, 0, ticks, ticks, 0x55c40000));
  const handler = box("hdlr", words(0, 0), Buffer.from(video ? "vide" : "soun"), Buffer.alloc(13));
  const entry = video
    ? box(
        "png ",
        words(0, 1),
        Buffer.alloc(16),
        words(65537, 72 << 16, 72 << 16, 0),
        Buffer.from([0, 1]),
        Buffer.alloc(32),
        words(0x0018ffff)
      )
    : box("sowt", words(0, 1, 0, 0, 65552, 0, 8000 << 16));
  const stbl = box(
    "stbl",
    box("stsd", words(0, 1), entry),
    box("stts", words(0, 1, ticks, 1)),
    box("stsc", words(0, 1, 1, ticks, 1)),
    box("stsz", words(0, sample.length / ticks, ticks)),
    box("stco", words(0, 1, offset))
  );
  const dinf = box("dinf", box("dref", words(0, 1), box("url ", words(1))));
  const media = video ? box("vmhd", words(1, 0, 0)) : box("smhd", words(0, 0));
  return box("trak", header, box("mdia", mdhd, handler, box("minf", media, dinf, stbl)));
}

/** One second of synthetic video with zero or more independent 8 kHz mono soundtracks. */
export function mp4Fixture(audioTracks = 1): Buffer {
  const ftyp = box("ftyp", Buffer.from("isom"), words(512), Buffer.from("isomiso2mp41"));
  const samples = [onePixel];
  for (let index = 0; index < audioTracks; index++) {
    const samplesForTrack = Buffer.alloc(16000);
    for (let i = 0; i < 8000; i++) {
      samplesForTrack.writeInt16LE(
        Math.round(512 * Math.sin(((index + 1) * Math.PI * i) / 10)),
        i * 2
      );
    }
    samples.push(samplesForTrack);
  }
  const mvhd = box(
    "mvhd",
    words(0, 0, 0, 1000, 1000, 65536, 1 << 24, 0, 0),
    matrix,
    Buffer.alloc(24),
    words(samples.length + 1)
  );
  let position = ftyp.length + 8;
  const tracks = samples.map((sample, index) => {
    const result = track(index + 1, sample, position);
    position += sample.length;
    return result;
  });
  return Buffer.concat([ftyp, box("mdat", ...samples), box("moov", mvhd, ...tracks)]);
}
