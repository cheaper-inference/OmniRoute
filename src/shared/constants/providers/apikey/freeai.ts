export const freeaiGateway = {
  freeai: {
    id: "freeai",
    alias: "freeai",
    name: "FreeAI",
    serviceKinds: ["llm"],
    icon: "code",
    color: "#171717",
    textIcon: "F",
    passthroughModels: true,
    website: "https://www.freeai.com",
    hasFree: true,
    freeNote:
      "Auto Coding, Chat and Reasoning are free. All FreeAI tokens on your account share a request limit.",
    apiHint:
      "Create a FreeAI token at https://www.freeai.com/settings/api and start with freeai/auto/coding:free.",
  },
} as const;
