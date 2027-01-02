import { saveCallLog } from "@/lib/usageDb";

type MusicCall = {
  model: string;
  provider: string;
  duration: number;
};

type MusicFailure = MusicCall & {
  status: number;
  error: string;
  requestBody?: unknown;
};

/** Both providers return a single track. Keep the audio itself out of the log. */
export function logMusicCall(call: MusicCall | MusicFailure): void {
  saveCallLog({
    method: "POST",
    path: "/v1/music/generations",
    ...("error" in call ? call : { status: 200, ...call, responseBody: { audio_count: 1 } }),
  }).catch(() => {});
}
