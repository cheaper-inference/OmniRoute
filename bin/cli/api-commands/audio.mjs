// AUTO-GENERATED from docs/openapi.yaml. Do not edit.
import { apiFetch, parseJsonBodyArg, runApiCommand } from "../api.mjs";
import { emit } from "../output.mjs";
import { readFileSync } from "node:fs";

export function register_audio(parent) {
  const tag = parent.command("audio").description("Audio endpoints");
  tag.command("post-api-v1-audio-speech")
    .description("Generate speech audio")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/audio/speech";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-audio-transcriptions")
    .description("Transcribe audio")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/audio/transcriptions";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-audio-translations")
    .description("Translate audio to English")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/audio/translations";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("get-api-v1-voices")
    .description("List ElevenLabs voices")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/voices";
      await runApiCommand(url, { method: "GET" }, gOpts, emit);
    });
  tag.command("post-api-v1-speech-to-text")
    .description("ElevenLabs speech-to-text")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/speech-to-text";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-text-to-speech-voice-id-")
    .description("ElevenLabs text-to-speech")
    .requiredOption("--voice-id <voiceId>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/text-to-speech/{voiceId}";
      url = url.replaceAll("{voiceId}", encodeURIComponent(opts.voiceId ?? ""));
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-sound-generation")
    .description("Create an ElevenLabs sound effect")
    .option("--output-format <output_format>", "Native ElevenLabs audio encoding; availability depends on the upstream plan.")
    .option("--enable-logging <enable_logging>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/sound-generation";
      const qs = new URLSearchParams();
      if (opts.outputFormat != null) qs.set("output_format", String(opts.outputFormat));
      if (opts.enableLogging != null) qs.set("enable_logging", String(opts.enableLogging));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-music")
    .description("Compose ElevenLabs music")
    .option("--output-format <output_format>", "Native ElevenLabs audio encoding; availability depends on the upstream plan.")
    .option("--enable-logging <enable_logging>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/music";
      const qs = new URLSearchParams();
      if (opts.outputFormat != null) qs.set("output_format", String(opts.outputFormat));
      if (opts.enableLogging != null) qs.set("enable_logging", String(opts.enableLogging));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-music-stream")
    .description("Stream ElevenLabs music")
    .option("--output-format <output_format>", "Native ElevenLabs audio encoding; availability depends on the upstream plan.")
    .option("--enable-logging <enable_logging>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/music/stream";
      const qs = new URLSearchParams();
      if (opts.outputFormat != null) qs.set("output_format", String(opts.outputFormat));
      if (opts.enableLogging != null) qs.set("enable_logging", String(opts.enableLogging));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-music-detailed")
    .description("Compose ElevenLabs music with its composition plan")
    .option("--output-format <output_format>", "Native ElevenLabs audio encoding; availability depends on the upstream plan.")
    .option("--enable-logging <enable_logging>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/music/detailed";
      const qs = new URLSearchParams();
      if (opts.outputFormat != null) qs.set("output_format", String(opts.outputFormat));
      if (opts.enableLogging != null) qs.set("enable_logging", String(opts.enableLogging));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-music-detailed-stream")
    .description("Stream ElevenLabs music and metadata as SSE")
    .option("--output-format <output_format>", "Native ElevenLabs audio encoding; availability depends on the upstream plan.")
    .option("--enable-logging <enable_logging>", "")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/music/detailed/stream";
      const qs = new URLSearchParams();
      if (opts.outputFormat != null) qs.set("output_format", String(opts.outputFormat));
      if (opts.enableLogging != null) qs.set("enable_logging", String(opts.enableLogging));
      if (qs.toString()) url += "?" + qs.toString();
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
  tag.command("post-api-v1-music-plan")
    .description("Create an ElevenLabs music composition plan")
    .requiredOption("--body <jsonOrPath>", "JSON body or @path/to/file.json")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      let url = "/api/v1/music/plan";
      const body = parseJsonBodyArg(opts.body, readFileSync);
      await runApiCommand(url, { method: "POST", body }, gOpts, emit);
    });
}
