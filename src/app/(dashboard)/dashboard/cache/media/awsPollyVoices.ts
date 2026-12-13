export interface VoiceOption {
  id: string;
  label: string;
}

/**
 * KEA-10337: Amazon Polly's en-US voices and the engines (the Polly model ids) each one runs on,
 * from https://docs.aws.amazon.com/polly/latest/dg/available-voices.html. Polly rejects a voice
 * its engine lacks, so the list follows the chosen model.
 */
export const AWS_POLLY_VOICES: { id: string; engines: string[] }[] = [
  { id: "Joanna", engines: ["standard", "neural", "generative"] },
  { id: "Matthew", engines: ["standard", "neural", "generative"] },
  { id: "Salli", engines: ["standard", "neural", "generative"] },
  { id: "Ivy", engines: ["standard", "neural"] },
  { id: "Kendra", engines: ["standard", "neural"] },
  { id: "Kimberly", engines: ["standard", "neural"] },
  { id: "Joey", engines: ["standard", "neural"] },
  { id: "Danielle", engines: ["neural", "long-form", "generative"] },
  { id: "Gregory", engines: ["neural", "long-form"] },
  { id: "Ruth", engines: ["neural", "long-form", "generative"] },
  { id: "Stephen", engines: ["neural", "generative"] },
  { id: "Justin", engines: ["neural"] },
  { id: "Kevin", engines: ["neural"] },
  { id: "Patrick", engines: ["long-form"] },
  { id: "Tiffany", engines: ["generative"] },
  { id: "Nate", engines: ["generative"] },
  { id: "Kenneth", engines: ["generative"] },
];

/** Polly's voices for `modelId` (`aws-polly/<engine>` or a bare engine id). */
export function awsPollyVoiceList(modelId: string): VoiceOption[] {
  const engine = modelId.slice(modelId.indexOf("/") + 1);
  return AWS_POLLY_VOICES.filter((v) => v.engines.includes(engine)).map((v) => ({
    id: v.id,
    label: `${v.id} (EN-US)`,
  }));
}
