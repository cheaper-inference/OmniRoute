export const hengpanGateway = {
  hengpan: {
    id: "hengpan",
    serviceKinds: ["llm"],
    alias: "hengpan",
    name: "Hengpan AI Gateway",
    icon: "hub",
    color: "#B91C1C",
    textIcon: "HP",
    passthroughModels: true,
    website: "https://www.hengpanmedia.com/gateway/",
    apiHint:
      "Create an API key at Hengpan AI Gateway and use https://www.hengpanmedia.com/gateway/v1 as the OpenAI-compatible base URL. Chat Completions uses Bearer authentication. The public model catalog is at /gateway/api/public-models; your available models are discovered from /gateway/v1/models after adding your key.",
  },
} as const;
