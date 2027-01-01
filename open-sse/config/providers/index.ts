import { rosebudProvider } from "./registry/rosebud/index.ts";
import type { RegistryEntry } from "./shared.ts";
import { unorouterProvider } from "./registry/unorouter/index.ts";
import { crowllmProvider } from "./registry/crowllm/index.ts";

import { aimlapiProvider } from "./registry/aimlapi/index.ts";
import { byteplusProvider } from "./registry/byteplus/index.ts";
import { bharatcodeProvider } from "./registry/bharatcode/index.ts";
import { cheapllmShopProvider } from "./registry/cheapllm-shop/index.ts";
import { gizmoProvider } from "./registry/gizmo/index.ts";
import { kiosapiProvider } from "./registry/kiosapi/index.ts";
import { plugskyProvider } from "./registry/plugsky/index.ts";
import { septorProvider } from "./registry/septor/index.ts";
import { meldportProvider } from "./registry/meldport/index.ts";
import { lucidityProvider } from "./registry/lucidity/index.ts";
import { cherryinProvider } from "./registry/cherryin/index.ts";
import { neosantaraProvider } from "./registry/neosantara/index.ts";
import { amazonNovaProvider } from "./registry/amazon-nova/index.ts";
import { shengsuanyunProvider } from "./registry/shengsuanyun/index.ts";
import { nabhCloudProvider } from "./registry/nabh-cloud/index.ts";
import { libertaiProvider } from "./registry/libertai/index.ts";
import { apertisProvider } from "./registry/apertis/index.ts";
import { modelverseProvider } from "./registry/modelverse/index.ts";
import { kymaapiProvider } from "./registry/kymaapi/index.ts";
import { atriaAsiProvider } from "./registry/atria-asi/index.ts";
import { synapProvider } from "./registry/synap/index.ts";
import { beeHeossiProvider } from "./registry/bee-heossi/index.ts";
import { miapiProvider } from "./registry/miapi/index.ts";
import { simplellmProvider } from "./registry/simplellm/index.ts";
import { aihubmixProvider } from "./registry/aihubmix/index.ts";
import { infronProvider } from "./registry/infron/index.ts";
import { zroProvider } from "./registry/zro/index.ts";
import { wallabyProvider } from "./registry/wallaby/index.ts";
import { impossiblProvider } from "./registry/impossibl/index.ts";
import { gonkarouterProvider } from "./registry/gonkarouter/index.ts";
import { vectoreeProvider } from "./registry/vectoree/index.ts";
import { routerplexProvider } from "./registry/routerplex/index.ts";
import { standardcomputeProvider } from "./registry/standardcompute/index.ts";
import { hpcAiProvider } from "./registry/hpc-ai/index.ts";
import { theGridProvider } from "./registry/the-grid/index.ts";
import { reflectionAiProvider } from "./registry/reflection-ai/index.ts";
import { cometapiProvider } from "./registry/cometapi/index.ts";
import { edenaiRunProvider } from "./registry/edenai-run/index.ts";
import { crusoecloudProvider } from "./registry/crusoecloud/index.ts";
import { gmiServingProvider } from "./registry/gmi-serving/index.ts";
import { aiandProvider } from "./registry/aiand/index.ts";
import { coralbricksProvider } from "./registry/coralbricks/index.ts";
import { cortecsProvider } from "./registry/cortecs/index.ts";
import { tensormeshProvider } from "./registry/tensormesh/index.ts";
import { runanywhereProvider } from "./registry/runanywhere/index.ts";
import { bilibiliIndexTranslateProvider } from "./registry/bilibili-index-translate/index.ts";
import { hanzoProvider } from "./registry/hanzo/index.ts";
import { unisoundProvider } from "./registry/unisound/index.ts";
import { infiniAiProvider } from "./registry/infini-ai/index.ts";
import { router9Provider } from "./registry/router9/index.ts";
import { inferbaseProvider } from "./registry/inferbase/index.ts";
import { jamaibaseProvider } from "./registry/jamaibase/index.ts";
import { compactifProvider } from "./registry/compactif/index.ts";
import { heliconeProvider } from "./registry/helicone/index.ts";
import { theRouterProvider } from "./registry/therouter/index.ts";
import { hostingerProvider } from "./registry/hostinger/index.ts";
import { inferenceApisProvider } from "./registry/inferenceapis/index.ts";
import { parasailProvider } from "./registry/parasail/index.ts";
import { prismInferenceProvider } from "./registry/prisminference/index.ts";
import { openInferProvider } from "./registry/openinfer/index.ts";
import { scxProvider } from "./registry/scx/index.ts";
import { getNadirProvider } from "./registry/getnadir/index.ts";
import { visparkInProvider } from "./registry/vispark-in/index.ts";
import { zeroGpuProvider } from "./registry/zerogpu/index.ts";
import { darkbloomProvider } from "./registry/darkbloom/index.ts";
import { clfAiGatewayProvider } from "./registry/clfaigateway/index.ts";
import { pipeLlmProvider } from "./registry/pipellm/index.ts";
import { matrixOriginProvider } from "./registry/matrixorigin/index.ts";
import { jieKouProvider } from "./registry/jiekou/index.ts";
import { tokenFactoryProvider } from "./registry/tokenfactory/index.ts";
import { tokenPlusProvider } from "./registry/tokenplus/index.ts";
import { tokenFluxProvider } from "./registry/tokenflux/index.ts";
import { merkiumProvider } from "./registry/merkium/index.ts";
import { gonkaBrokerProvider } from "./registry/gonka-broker/index.ts";
import { moarkProvider } from "./registry/moark/index.ts";
import { munitoProvider } from "./registry/munito/index.ts";
import { experientialLabsProvider } from "./registry/experiential-labs/index.ts";
import { openKodoProvider } from "./registry/openkodo/index.ts";
import { crazyrouterProvider } from "./registry/crazyrouter/index.ts";
import { dreampromptingProvider } from "./registry/dreamprompting/index.ts";
import { rewindProvider } from "./registry/rewind/index.ts";
import { moondreamProvider } from "./registry/moondream/index.ts";
import { siliconflowCnProvider } from "./registry/siliconflow-cn/index.ts";
import { netwrckProvider } from "./registry/netwrck/index.ts";
import { amuxProvider } from "./registry/amux/index.ts";
import { apimartProvider } from "./registry/apimart/index.ts";
import { ifmProvider } from "./registry/ifm/index.ts";
import { ospreyaiProvider } from "./registry/ospreyai/index.ts";
import { refuselessProvider } from "./registry/refuseless/index.ts";
import { cubenceProvider } from "./registry/cubence/index.ts";
import { fennoProvider } from "./registry/fenno/index.ts";
import { packycodeProvider } from "./registry/packycode/index.ts";
import { closeaiProxyProvider } from "./registry/closeai-proxy/index.ts";
import { dmxapiProvider } from "./registry/dmxapi/index.ts";
import { api88Provider } from "./registry/88api/index.ts";
import { aicodewithProvider } from "./registry/aicodewith/index.ts";
import { aigocodeProvider } from "./registry/aigocode/index.ts";
import { aigc2dProvider } from "./registry/aigc2d/index.ts";
import { aicomingTopProvider } from "./registry/aicoming-top/index.ts";
import { alltokensProvider } from "./registry/alltokens/index.ts";
import { teamorouterProvider } from "./registry/teamorouter/index.ts";
import { uncensoredChatProvider } from "./registry/uncensored-chat/index.ts";
import { lightningAiProvider } from "./registry/lightning-ai/index.ts";
import { apitoProvider } from "./registry/apito/index.ts";
import { mlxGemmaProvider } from "./registry/mlx/index.ts";
import { mlxQwenProvider } from "./registry/mlx/index.ts";
import { ollama_cloudProvider } from "./registry/ollama-cloud/index.ts";
import { syntheticProvider } from "./registry/synthetic/index.ts";
import { ideogramProvider } from "./registry/ideogram/index.ts";
import { friendliaiProvider } from "./registry/friendliai/index.ts";
import { adapta_webProvider } from "./registry/adapta-web/index.ts";
import { notion_webProvider } from "./registry/notion-web/index.ts";
import { anthropicProvider } from "./registry/anthropic/index.ts";
import { sambanovaProvider } from "./registry/sambanova/index.ts";
import { deepaiProvider } from "./registry/deepai/index.ts";
import { upstageProvider } from "./registry/upstage/index.ts";
import { nebiusProvider } from "./registry/nebius/index.ts";
import { fireworksProvider } from "./registry/fireworks/index.ts";
import { freebuffProvider } from "./registry/freebuff/index.ts";
import { llamagateProvider } from "./registry/llamagate/index.ts";
import { glmProvider } from "./registry/glm/index.ts";
import { glmtProvider } from "./registry/glm/t/index.ts";
import { glm_cnProvider } from "./registry/glm/cn/index.ts";
import { agnes_cnProvider } from "./registry/agnes/cn/index.ts";
import { traeProvider } from "./registry/trae/index.ts";
import { muse_spark_webProvider } from "./registry/muse-spark-web/index.ts";
import { lmarenaProvider } from "./registry/lmarena/index.ts";
import { kilocodeProvider } from "./registry/kilocode/index.ts";
import { workbuddyProvider } from "./registry/workbuddy/index.ts";
import { githubProvider } from "./registry/github/index.ts";
import { gheCopilotProvider } from "./registry/ghe-copilot/index.ts";
import { difyProvider } from "./registry/dify/index.ts";
import { ovhcloudProvider } from "./registry/ovhcloud/index.ts";
import { claudeProvider } from "./registry/claude/index.ts";
import { claude_webProvider } from "./registry/claude/web/index.ts";
import { cloudflarePlaygroundProvider } from "./registry/cloudflare-playground/index.ts";
import { bedrockProvider } from "./registry/bedrock/index.ts";
import { inner_aiProvider } from "./registry/inner-ai/index.ts";
import { qwenworkProvider } from "./registry/qwenwork/index.ts";
import { qwenworkEnterpriseProvider } from "./registry/qwenwork-enterprise/index.ts";
import { qoderProvider } from "./registry/qoder/index.ts";
import { xiaomi_mimoProvider } from "./registry/xiaomi-mimo/index.ts";
import { xiaomi_mimo_token_planProvider } from "./registry/xiaomi-mimo-token-plan/index.ts";
import { codestralProvider } from "./registry/codestral/index.ts";
import { wandbProvider } from "./registry/wandb/index.ts";
import { predibaseProvider } from "./registry/predibase/index.ts";
import { baichuanProvider } from "./registry/baichuan/index.ts";
import { yiProvider } from "./registry/yi/index.ts";
import { dothooshProvider } from "./registry/dothoosh/index.ts";
import { deepseekProvider } from "./registry/deepseek/index.ts";
import { deepseek_webProvider } from "./registry/deepseek/web/index.ts";
import { dgridProvider } from "./registry/dgrid/index.ts";
import { baiProvider } from "./registry/bai/index.ts";
import { qiniuProvider } from "./registry/qiniu/index.ts";
import { kimi_coding_apikeyProvider } from "./registry/kimi/coding-apikey/index.ts";
import { kimi_codingProvider } from "./registry/kimi/coding/index.ts";
import { kimiProvider } from "./registry/kimi/index.ts";
import { kimi_webProvider } from "./registry/kimi/web/index.ts";
import { groqProvider } from "./registry/groq/index.ts";
import { inference_netProvider } from "./registry/inference-net/index.ts";
import { hetznerProvider } from "./registry/hetzner/index.ts";
import { grokifiedProvider } from "./registry/grokified/index.ts";
import { replicateProvider } from "./registry/replicate/index.ts";
import { cerebriumProvider } from "./registry/cerebrium/index.ts";
import { llm7Provider } from "./registry/llm7/index.ts";
import { cerebrasProvider } from "./registry/cerebras/index.ts";
import { charmHyperProvider } from "./registry/charm-hyper/index.ts";
import { nubeProvider } from "./registry/nube/index.ts";
import { clinepassProvider } from "./registry/clinepass/index.ts";
import { sparkdeskProvider } from "./registry/sparkdesk/index.ts";
import { nlpcloudProvider } from "./registry/nlpcloud/index.ts";
import { oneminaiProvider } from "./registry/oneminai/index.ts";
import { nvidiaProvider } from "./registry/nvidia/index.ts";
import { api_airforceProvider } from "./registry/api-airforce/index.ts";
import { mistralProvider } from "./registry/mistral/index.ts";
import { mistralVibeProvider } from "./registry/mistral-vibe/index.ts";
import { togetherProvider } from "./registry/together/index.ts";
import { cohereProvider } from "./registry/cohere/index.ts";
import { cursorProvider, cursor_apiProvider } from "./registry/cursor/index.ts";
import { volcengineProvider } from "./registry/volcengine/index.ts";
import { volcengine_agent_planProvider } from "./registry/volcengine/agent-plan/index.ts";
import { volcengine_coding_planProvider } from "./registry/volcengine/coding-plan/index.ts";
import { freetheaiProvider } from "./registry/freetheai/index.ts";
import { g4f_groqProvider } from "./registry/g4f-groq/index.ts";
import { g4f_geminiProvider } from "./registry/g4f-gemini/index.ts";
import { g4f_pollinationsProvider } from "./registry/g4f-pollinations/index.ts";
import { g4f_ollamaProvider } from "./registry/g4f-ollama/index.ts";
import { g4f_nvidiaProvider } from "./registry/g4f-nvidia/index.ts";
import { tencentProvider } from "./registry/tencent/index.ts";
import { notrack_webProvider } from "./registry/notrack-web/index.ts";
import { cozeProvider } from "./registry/coze/index.ts";
import { ai21Provider } from "./registry/ai21/index.ts";
import { publicaiProvider } from "./registry/publicai/index.ts";
import { featherless_aiProvider } from "./registry/featherless-ai/index.ts";
import { antigravityProvider } from "./registry/antigravity/index.ts";
import { openaiProvider } from "./registry/openai/index.ts";
import { snowflakeProvider } from "./registry/snowflake/index.ts";
import { huggingfaceProvider } from "./registry/huggingface/index.ts";
import { freeaiapikeyProvider } from "./registry/freeaiapikey/index.ts";
import { qwen_cloudProvider } from "./registry/qwen-cloud/index.ts";
import { qwen_cloud_token_planProvider } from "./registry/qwen-cloud-token-plan/index.ts";
import { zai_webProvider } from "./registry/zai-web/index.ts";
import { modalProvider } from "./registry/modal/index.ts";
import { zenmuxProvider } from "./registry/zenmux/index.ts";
import { leonardoProvider } from "./registry/leonardo/index.ts";
import { grok_webProvider } from "./registry/grok-web/index.ts";
import { kieProvider } from "./registry/kie/index.ts";
import { monsterapiProvider } from "./registry/monsterapi/index.ts";
import { modelscopeProvider } from "./registry/modelscope/index.ts";
import { sensenovaProvider } from "./registry/sensenova/index.ts";
import { hyperbolicProvider } from "./registry/hyperbolic/index.ts";
import { runcrateProvider } from "./registry/runcrate/index.ts";
import { t3_webProvider } from "./registry/t3-web/index.ts";
import { conol_webProvider } from "./registry/conol-web/index.ts";
import { chatplaygroundProvider } from "./registry/chatplayground/index.ts";
import { iflytekProvider } from "./registry/iflytek/index.ts";
import { poeProvider } from "./registry/poe/index.ts";
import { bazaarlinkProvider } from "./registry/bazaarlink/index.ts";
import { perplexityProvider } from "./registry/perplexity/index.ts";
import { perplexityAgentProvider } from "./registry/perplexity/agent/index.ts";
import { perplexity_webProvider } from "./registry/perplexity/web/index.ts";
import { minimaxProvider } from "./registry/minimax/index.ts";
import { minimax_cnProvider } from "./registry/minimax/cn/index.ts";
import { haiperProvider } from "./registry/haiper/index.ts";
import { bytezProvider } from "./registry/bytez/index.ts";
import { blackboxProvider } from "./registry/blackbox/index.ts";
import { blackbox_webProvider } from "./registry/blackbox/web/index.ts";
import { uncloseaiProvider } from "./registry/uncloseai/index.ts";
import { nscaleProvider } from "./registry/nscale/index.ts";
import { chatgpt_web_codexProvider } from "./registry/chatgpt-web-codex/index.ts";
import { chatgpt_webProvider } from "./registry/chatgpt-web/index.ts";
import { openrouterProvider } from "./registry/openrouter/index.ts";
import { falOpenRouterProvider } from "./registry/fal-openrouter/index.ts";
import { cheaperinferenceProvider } from "./registry/cheaperinference/index.ts";
import { openvectaProvider } from "./registry/openvecta/index.ts";
import { openferenceProvider } from "./registry/openference/index.ts";
import { openference_apiProvider } from "./registry/openference-api/index.ts";
import { orcarouterProvider } from "./registry/orcarouter/index.ts";
import { copilot_webProvider } from "./registry/copilot-web/index.ts";
import { copilot_m365_webProvider } from "./registry/copilot-m365-web/index.ts";
import { stepfunProvider } from "./registry/stepfun/index.ts";
import { freemodel_devProvider } from "./registry/freemodel-dev/index.ts";
import { gitlawbProvider } from "./registry/gitlawb/index.ts";
import { liquidProvider } from "./registry/liquid/index.ts";
import { arceeAiProvider } from "./registry/arcee-ai/index.ts";
import { deepinfraProvider } from "./registry/deepinfra/index.ts";
import { flexaiProvider } from "./registry/flexai/index.ts";
import { fastrunProvider } from "./registry/fastrun/index.ts";
import { flatkeyProvider } from "./registry/flatkey/index.ts";
import { agyProvider } from "./registry/agy/index.ts";
import { agnesProvider } from "./registry/agnes/index.ts";
import { aihordeProvider } from "./registry/aihorde/index.ts";
import { ainativeProvider } from "./registry/ainative/index.ts";
import { aionProvider } from "./registry/aion/index.ts";
import { udioProvider } from "./registry/udio/index.ts";
import { longcatProvider } from "./registry/longcat/index.ts";
import { vertex_partnerProvider } from "./registry/vertex/partner/index.ts";
import { vertexProvider } from "./registry/vertex/index.ts";
import { duckduckgo_webProvider } from "./registry/duckduckgo-web/index.ts";
import { xaiProvider, xai_oauthProvider } from "./registry/xai/index.ts";
import { morphProvider } from "./registry/morph/index.ts";
import { siliconflowProvider } from "./registry/siliconflow/index.ts";
import { infomaniakProvider } from "./registry/infomaniak/index.ts";
import { gitlab_duoProvider } from "./registry/gitlab-duo/index.ts";
import { command_codeProvider } from "./registry/command-code/index.ts";
import { novitaProvider } from "./registry/novita/index.ts";
import { regoloProvider } from "./registry/regolo/index.ts";
import { devin_desktopProvider } from "./registry/devin-desktop/index.ts";
import { zcodeProvider } from "./registry/zcode/index.ts";
import { minimaxCodeProvider } from "./registry/minimax-code/index.ts";
import { zed_hostedProvider } from "./registry/zed-hosted/index.ts";
import { nanogptProvider } from "./registry/nanogpt/index.ts";
import { lunarouteProvider } from "./registry/lunaroute/index.ts";
import { nanProvider } from "./registry/nan/index.ts";
import { apmixProvider } from "./registry/apmix/index.ts";
import { scalewayProvider } from "./registry/scaleway/index.ts";
import { agentrouterProvider } from "./registry/agentrouter/index.ts";
import { zaiProvider } from "./registry/zai/index.ts";
import { bigmodelProvider } from "./registry/bigmodel/index.ts";
import { waferProvider } from "./registry/wafer/index.ts";
import { huggingchatProvider } from "./registry/huggingchat/index.ts";
import { yuanbao_webProvider } from "./registry/yuanbao-web/index.ts";
import { qianfanProvider } from "./registry/qianfan/index.ts";
import { meta_llamaProvider } from "./registry/meta-llama/index.ts";
import { cloudflare_aiProvider } from "./registry/cloudflare-ai/index.ts";
import { nous_researchProvider } from "./registry/nous-research/index.ts";
import { alibabaProvider } from "./registry/alibaba/index.ts";
import { alibaba_cnProvider } from "./registry/alibaba/cn/index.ts";
import { doubaoProvider } from "./registry/doubao/index.ts";
import { doubao_webProvider } from "./registry/doubao/web/index.ts";
import { kilo_gatewayProvider } from "./registry/kilo-gateway/index.ts";
import { bailian_coding_planProvider } from "./registry/bailian-coding-plan/index.ts";
import { gigachatProvider } from "./registry/gigachat/index.ts";
import { devin_cliProvider } from "./registry/devin-cli/index.ts";
import { devin_cli_agenticProvider } from "./registry/devin-cli-agentic/index.ts";
import { auggieProvider } from "./registry/auggie/index.ts";
import { chutesProvider } from "./registry/chutes/index.ts";
import { chenzkProvider } from "./registry/chenzk/index.ts";
import { factoryProvider } from "./registry/factory/index.ts";
import { databricksProvider } from "./registry/databricks/index.ts";
import { rekaProvider } from "./registry/reka/index.ts";
import { ashnaProvider } from "./registry/ashna/index.ts";
import { gapgptProvider } from "./registry/gapgpt/index.ts";
import { hooshyarProvider } from "./registry/hooshyar/index.ts";
import { typhoonProvider } from "./registry/typhoon/index.ts";
import { inceptionProvider } from "./registry/inception/index.ts";
import { sarvamProvider } from "./registry/sarvam/index.ts";
import { writerProvider } from "./registry/writer/index.ts";
import { plamoProvider } from "./registry/plamo/index.ts";
import { clova_studioProvider } from "./registry/clova-studio/index.ts";
import { internlmProvider } from "./registry/internlm/index.ts";
import { ant_lingProvider } from "./registry/ant-ling/index.ts";
import { vercel_ai_gatewayProvider } from "./registry/vercel-ai-gateway/index.ts";
import { v0_vercelProvider } from "./registry/v0-vercel/index.ts";
import { opencode_zenProvider } from "./registry/opencode/zen/index.ts";
import { opencode_goProvider } from "./registry/opencode/go/index.ts";
import { opencode_serverProvider } from "./registry/opencode-server/index.ts";
import { dahlProvider } from "./registry/dahl/index.ts";
import { maritalkProvider } from "./registry/maritalk/index.ts";
import { basetenProvider } from "./registry/baseten/index.ts";
import { geminiProvider } from "./registry/gemini/index.ts";
import { googleAiUltraProvider } from "./registry/google-ai-ultra-hermes/index.ts";
import { gemini_webProvider } from "./registry/gemini/web/index.ts";
import { clineProvider } from "./registry/cline/index.ts";
import { herokuProvider } from "./registry/heroku/index.ts";
import { bluesmindsProvider } from "./registry/bluesminds/index.ts";
import { baiduProvider } from "./registry/baidu/index.ts";
import { pollinationsProvider } from "./registry/pollinations/index.ts";
import { veoaifree_webProvider } from "./registry/veoaifree-web/index.ts";
import { codexProvider } from "./registry/codex/index.ts";
import { chatgptProvider } from "./registry/chatgpt/index.ts";
import { codexAppServerProvider } from "./registry/codex-app-server/index.ts";
import { maxaiProvider } from "./registry/maxai/index.ts";
import { ucProvider } from "./registry/uc/index.ts";
import { ucDirectProvider } from "./registry/uc-direct/index.ts";
import { veniceProvider } from "./registry/venice/index.ts";
import { kiroProvider } from "./registry/kiro/index.ts";
import { openadapterProvider } from "./registry/openadapter/index.ts";
import { ditProvider } from "./registry/dit/index.ts";
import { tokenrouterProvider } from "./registry/tokenrouter/index.ts";
import { token_kioskProvider } from "./registry/token-kiosk/index.ts";
import { grok_cliProvider } from "./registry/grok-cli/index.ts";
import { codebuddy_cnProvider } from "./registry/codebuddy-cn/index.ts";
import { codebuddy_intlProvider } from "./registry/codebuddy-intl/index.ts";
import { pioneerProvider } from "./registry/pioneer/index.ts";
import { zenmux_freeProvider } from "./registry/zenmux-free/index.ts";
import { sumopodProvider } from "./registry/sumopod/index.ts";
import { x5labProvider } from "./registry/x5lab/index.ts";
import { kenariProvider } from "./registry/kenari/index.ts";
import { navyProvider } from "./registry/navy/index.ts";
import { naraProvider } from "./registry/nara/index.ts";
import { xkiroProvider } from "./registry/xkiro/index.ts";
import { opperProvider } from "./registry/opper/index.ts";
import { requestyProvider } from "./registry/requesty/index.ts";
import { sealionProvider } from "./registry/sealion/index.ts";
import { routewayProvider } from "./registry/routeway/index.ts";
import { digitaloceanProvider } from "./registry/digitalocean/index.ts";
import { hcnsecProvider } from "./registry/hcnsec/index.ts";
import { promptqlProvider } from "./registry/promptql/index.ts";
import { hyperagentProvider } from "./registry/hyperagent/index.ts";
import { muse_codeProvider } from "./registry/muse-code/index.ts";
import { naga_acProvider } from "./registry/naga-ac/index.ts";
import { chatanywhereProvider } from "./registry/chatanywhere/index.ts";
import { zyloApiProvider } from "./registry/zylo-api/index.ts";
import { poolsideProvider } from "./registry/poolside/index.ts";
import { fastrouterProvider } from "./registry/fastrouter/index.ts";
import { anyapiProvider } from "./registry/anyapi/index.ts";
import { beatapiProvider } from "./registry/beatapi/index.ts";
import { electronhubProvider } from "./registry/electronhub/index.ts";
import { llmgatewayProvider } from "./registry/llmgateway/index.ts";
import { lyceumProvider } from "./registry/lyceum/index.ts";
import { llmKiwiProvider } from "./registry/llm-kiwi/index.ts";
import { literouterProvider } from "./registry/literouter/index.ts";
import { greenptProvider } from "./registry/greenpt/index.ts";
import { ainetcafeProvider } from "./registry/ainetcafe/index.ts";
import { evrenProvider } from "./registry/evren/index.ts";
import { cheapaimodelProvider } from "./registry/cheapaimodel/index.ts";
import { hengpanProvider } from "./registry/hengpan/index.ts";
import { obscurifyProvider } from "./registry/obscurify/index.ts";
import { onomeoProvider } from "./registry/onomeo/index.ts";
import { eurouterProvider } from "./registry/eurouter/index.ts";
import { unificallyProvider } from "./registry/unifically/index.ts";
import { piapiProvider } from "./registry/piapi/index.ts";
import { getgoapiProvider } from "./registry/getgoapi/index.ts";
import { laozhangProvider } from "./registry/laozhang/index.ts";
import { yApiProvider } from "./registry/y-api/index.ts";
import { mnnAiProvider } from "./registry/mnn-ai/index.ts";
import { meganovaAiProvider } from "./registry/meganova-ai/index.ts";
import { mixlayerProvider } from "./registry/mixlayer/index.ts";
import { spekaProvider } from "./registry/speka/index.ts";
import { tokenreplyProvider } from "./registry/tokenreply/index.ts";
import { yoloAutoProvider } from "./registry/yolo-auto/index.ts";
import { dxntProvider } from "./registry/dxnt/index.ts";
import { cloudcodeOneProvider } from "./registry/cloudcode-one/index.ts";
import { ofoxaiProvider } from "./registry/ofoxai/index.ts";
import { zerolimitaiProvider } from "./registry/zerolimitai/index.ts";
import { helyxaiProvider } from "./registry/helyxai/index.ts";
import { aurikoProvider } from "./registry/auriko/index.ts";
import { poixeAiProvider } from "./registry/poixe-ai/index.ts";
import { nagaAiProvider } from "./registry/naga-ai/index.ts";
import { chatOripeProvider } from "./registry/chat-oripe/index.ts";
import { freeinferenceProvider } from "./registry/freeinference/index.ts";
import { freeAiProvider } from "./registry/free-ai/index.ts";
import { voidAiProvider } from "./registry/void-ai/index.ts";
import { helixmindProvider } from "./registry/helixmind/index.ts";
import { tabitokenProvider } from "./registry/tabitoken/index.ts";
import { seekaiProvider } from "./registry/seekai/index.ts";
import { tokenmarketProvider } from "./registry/tokenmarket/index.ts";
import { tokenharborProvider } from "./registry/tokenharbor/index.ts";
import { jembatanaiProvider } from "./registry/jembatanai/index.ts";
import { aigrowProvider } from "./registry/aigrow/index.ts";
import { dagonProvider } from "./registry/dagon/index.ts";
import { telnyxProvider } from "./registry/telnyx/index.ts";
import { twinmindProvider } from "./registry/twinmind/index.ts";
import { syntxProvider } from "./registry/syntx/index.ts";
import { daoxeProvider } from "./registry/daoxe/index.ts";
import { gisooProvider } from "./registry/gisoo/index.ts";
import { atlascloudProvider } from "./registry/atlascloud/index.ts";
import { paretoProvider } from "./registry/pareto/index.ts";
import { demonrouteProvider } from "./registry/demonroute/index.ts";
import { inf_codeProvider } from "./registry/inf-code/index.ts";
import { atlaraProvider } from "./registry/atlara/index.ts";
import { aiapiNetworkProvider } from "./registry/aiapi-network/index.ts";
import { nodecodeProvider } from "./registry/nodecode/index.ts";
import { fluenceProvider } from "./registry/fluence/index.ts";
import { hopscotchProvider } from "./registry/hopscotch/index.ts";
import { scenepondProvider } from "./registry/scenepond/index.ts";
import { paraloncloudProvider } from "./registry/paraloncloud/index.ts";
import { empiriolabsProvider } from "./registry/empiriolabs/index.ts";
import { trustedrouterProvider } from "./registry/trustedrouter/index.ts";
import { ttokenProvider } from "./registry/ttoken/index.ts";
import { cloudgpuProvider } from "./registry/cloudgpu/index.ts";
import { subqProvider } from "./registry/subq/index.ts";
import { naceProvider } from "./registry/nace/index.ts";
import { llmtrProvider } from "./registry/llmtr/index.ts";
import { martllmProvider } from "./registry/martllm/index.ts";
import { voightProvider } from "./registry/voight/index.ts";
import { lunomiProvider } from "./registry/lunomi/index.ts";
import { droprouterProvider } from "./registry/droprouter/index.ts";
import { modapiProvider } from "./registry/modapi/index.ts";
import { scaledownProvider } from "./registry/scaledown/index.ts";
import { iteracomputeProvider } from "./registry/iteracompute/index.ts";
import { sparkrayProvider } from "./registry/sparkray/index.ts";
import { bf16Provider } from "./registry/bf16/index.ts";
import { euJevProvider } from "./registry/eu-jev/index.ts";
import { aisenseapiProvider } from "./registry/aisenseapi/index.ts";
import { cozeCnProvider } from "./registry/coze-cn/index.ts";
import { fastgptCloudProvider } from "./registry/fastgpt-cloud/index.ts";
import { akashmlProvider } from "./registry/akashml/index.ts";
import { iaskProvider } from "./registry/iask/index.ts";
import { sidehopProvider } from "./registry/sidehop/index.ts";
import { ainestraProvider } from "./registry/ainestra/index.ts";
import { popnowProvider } from "./registry/popnow/index.ts";
import { nodehelixProvider } from "./registry/nodehelix/index.ts";

export const REGISTRY: Record<string, RegistryEntry> = {
  aimlapi: aimlapiProvider,
  "mlx-gemma": mlxGemmaProvider,
  "mlx-qwen": mlxQwenProvider,
  "ollama-cloud": ollama_cloudProvider,
  synthetic: syntheticProvider,
  ideogram: ideogramProvider,
  friendliai: friendliaiProvider,
  "adapta-web": adapta_webProvider,
  "notion-web": notion_webProvider,
  anthropic: anthropicProvider,
  sambanova: sambanovaProvider,
  upstage: upstageProvider,
  deepai: deepaiProvider,
  nebius: nebiusProvider,
  fireworks: fireworksProvider,
  freebuff: freebuffProvider,
  llamagate: llamagateProvider,
  glm: glmProvider,
  glmt: glmtProvider,
  "glm-cn": glm_cnProvider,
  trae: traeProvider,
  "muse-spark-web": muse_spark_webProvider,
  lmarena: lmarenaProvider,
  kilocode: kilocodeProvider,
  workbuddy: workbuddyProvider,
  github: githubProvider,
  "ghe-copilot": gheCopilotProvider,
  dify: difyProvider,
  ovhcloud: ovhcloudProvider,
  claude: claudeProvider,
  "claude-web": claude_webProvider,
  "cloudflare-playground": cloudflarePlaygroundProvider,
  bedrock: bedrockProvider,
  "inner-ai": inner_aiProvider,
  qoder: qoderProvider,
  qwenwork: qwenworkProvider,
  "qwenwork-enterprise": qwenworkEnterpriseProvider,
  "xiaomi-mimo": xiaomi_mimoProvider,
  "xiaomi-mimo-token-plan": xiaomi_mimo_token_planProvider,
  codestral: codestralProvider,
  wandb: wandbProvider,
  predibase: predibaseProvider,
  baichuan: baichuanProvider,
  yi: yiProvider,
  deepseek: deepseekProvider,
  dothoosh: dothooshProvider,
  "deepseek-web": deepseek_webProvider,
  dgrid: dgridProvider,
  bai: baiProvider,
  qiniu: qiniuProvider,
  "kimi-coding-apikey": kimi_coding_apikeyProvider,
  "kimi-coding": kimi_codingProvider,
  kimi: kimiProvider,
  "kimi-web": kimi_webProvider,
  groq: groqProvider,
  "inference-net": inference_netProvider,
  hetzner: hetznerProvider,
  grokified: grokifiedProvider,
  replicate: replicateProvider,
  cerebrium: cerebriumProvider,
  llm7: llm7Provider,
  cerebras: cerebrasProvider,
  "charm-hyper": charmHyperProvider,
  nube: nubeProvider,
  clinepass: clinepassProvider,
  sparkdesk: sparkdeskProvider,
  nlpcloud: nlpcloudProvider,
  oneminai: oneminaiProvider,
  nvidia: nvidiaProvider,
  "api-airforce": api_airforceProvider,
  mistral: mistralProvider,
  "mistral-vibe": mistralVibeProvider,
  together: togetherProvider,
  cohere: cohereProvider,
  cursor: cursorProvider,
  "cursor-api": cursor_apiProvider,
  volcengine: volcengineProvider,
  "volcengine-agent-plan": volcengine_agent_planProvider,
  "volcengine-coding-plan": volcengine_coding_planProvider,
  freetheai: freetheaiProvider,
  "g4f-groq": g4f_groqProvider,
  "g4f-gemini": g4f_geminiProvider,
  "g4f-pollinations": g4f_pollinationsProvider,
  "g4f-ollama": g4f_ollamaProvider,
  "g4f-nvidia": g4f_nvidiaProvider,
  tencent: tencentProvider,
  coze: cozeProvider,
  ai21: ai21Provider,
  publicai: publicaiProvider,
  "featherless-ai": featherless_aiProvider,
  antigravity: antigravityProvider,
  openai: openaiProvider,
  snowflake: snowflakeProvider,
  huggingface: huggingfaceProvider,
  freeaiapikey: freeaiapikeyProvider,
  "qwen-cloud": qwen_cloudProvider,
  "qwen-cloud-token-plan": qwen_cloud_token_planProvider,
  "zai-web": zai_webProvider,
  modal: modalProvider,
  zenmux: zenmuxProvider,
  leonardo: leonardoProvider,
  "grok-web": grok_webProvider,
  kie: kieProvider,
  monsterapi: monsterapiProvider,
  modelscope: modelscopeProvider,
  sensenova: sensenovaProvider,
  hyperbolic: hyperbolicProvider,
  runcrate: runcrateProvider,
  "t3-web": t3_webProvider,
  "conol-web": conol_webProvider,
  chatplayground: chatplaygroundProvider,
  iflytek: iflytekProvider,
  poe: poeProvider,
  bazaarlink: bazaarlinkProvider,
  perplexity: perplexityProvider,
  "perplexity-agent": perplexityAgentProvider,
  "perplexity-web": perplexity_webProvider,
  minimax: minimaxProvider,
  "minimax-cn": minimax_cnProvider,
  haiper: haiperProvider,
  bytez: bytezProvider,
  blackbox: blackboxProvider,
  "blackbox-web": blackbox_webProvider,
  uncloseai: uncloseaiProvider,
  nscale: nscaleProvider,
  "chatgpt-web-codex": chatgpt_web_codexProvider,
  "chatgpt-web": chatgpt_webProvider,
  openrouter: openrouterProvider,
  "fal-openrouter": falOpenRouterProvider,
  cheaperinference: cheaperinferenceProvider,
  openvecta: openvectaProvider,
  openference: openferenceProvider,
  "openference-api": openference_apiProvider,
  orcarouter: orcarouterProvider,
  "copilot-web": copilot_webProvider,
  "copilot-m365-web": copilot_m365_webProvider,
  stepfun: stepfunProvider,
  "freemodel-dev": freemodel_devProvider,
  gitlawb: gitlawbProvider,
  liquid: liquidProvider,
  "arcee-ai": arceeAiProvider,
  deepinfra: deepinfraProvider,
  flexai: flexaiProvider,
  fastrun: fastrunProvider,
  flatkey: flatkeyProvider,
  agy: agyProvider,
  agnes: agnesProvider,
  "agnes-cn": agnes_cnProvider,
  aihorde: aihordeProvider,
  ainative: ainativeProvider,
  aion: aionProvider,
  udio: udioProvider,
  longcat: longcatProvider,
  "vertex-partner": vertex_partnerProvider,
  vertex: vertexProvider,
  "duckduckgo-web": duckduckgo_webProvider,
  xai: xaiProvider,
  "xai-oauth": xai_oauthProvider,
  morph: morphProvider,
  siliconflow: siliconflowProvider,
  infomaniak: infomaniakProvider,
  "gitlab-duo": gitlab_duoProvider,
  "command-code": command_codeProvider,
  novita: novitaProvider,
  regolo: regoloProvider,
  "devin-desktop": devin_desktopProvider,
  zcode: zcodeProvider,
  "minimax-code": minimaxCodeProvider,
  "zed-hosted": zed_hostedProvider,
  nanogpt: nanogptProvider,
  lunaroute: lunarouteProvider,
  nan: nanProvider,
  apmix: apmixProvider,
  scaleway: scalewayProvider,
  agentrouter: agentrouterProvider,
  zai: zaiProvider,
  bigmodel: bigmodelProvider,
  huggingchat: huggingchatProvider,
  "yuanbao-web": yuanbao_webProvider,
  "notrack-web": notrack_webProvider,
  qianfan: qianfanProvider,
  "meta-llama": meta_llamaProvider,
  "cloudflare-ai": cloudflare_aiProvider,
  "nous-research": nous_researchProvider,
  alibaba: alibabaProvider,
  "alibaba-cn": alibaba_cnProvider,
  doubao: doubaoProvider,
  "doubao-web": doubao_webProvider,
  "kilo-gateway": kilo_gatewayProvider,
  "bailian-coding-plan": bailian_coding_planProvider,
  gigachat: gigachatProvider,
  "devin-cli": devin_cliProvider,
  "devin-cli-agentic": devin_cli_agenticProvider,
  auggie: auggieProvider,
  rosebud: rosebudProvider,
  chutes: chutesProvider,
  chenzk: chenzkProvider,
  factory: factoryProvider,
  databricks: databricksProvider,
  reka: rekaProvider,
  ashna: ashnaProvider,
  gapgpt: gapgptProvider,
  hooshyar: hooshyarProvider,
  typhoon: typhoonProvider,
  inception: inceptionProvider,
  sarvam: sarvamProvider,
  writer: writerProvider,
  plamo: plamoProvider,
  "clova-studio": clova_studioProvider,
  internlm: internlmProvider,
  "ant-ling": ant_lingProvider,
  "vercel-ai-gateway": vercel_ai_gatewayProvider,
  "v0-vercel": v0_vercelProvider,
  "opencode-zen": opencode_zenProvider,
  "opencode-go": opencode_goProvider,
  "opencode-server": opencode_serverProvider,
  dahl: dahlProvider,
  maritalk: maritalkProvider,
  baseten: basetenProvider,
  gemini: geminiProvider,
  "google-ai-ultra-hermes": googleAiUltraProvider,
  "gemini-web": gemini_webProvider,
  cline: clineProvider,
  heroku: herokuProvider,
  bluesminds: bluesmindsProvider,
  baidu: baiduProvider,
  pollinations: pollinationsProvider,
  "veoaifree-web": veoaifree_webProvider,
  codex: codexProvider,
  chatgpt: chatgptProvider,
  "codex-app-server": codexAppServerProvider,
  maxai: maxaiProvider,
  uc: ucProvider,
  "uc-direct": ucDirectProvider,
  venice: veniceProvider,
  kiro: kiroProvider,
  byteplus: byteplusProvider,
  "cheapllm-shop": cheapllmShopProvider,
  gizmo: gizmoProvider,
  kiosapi: kiosapiProvider,
  plugsky: plugskyProvider,
  septor: septorProvider,
  meldport: meldportProvider,
  lucidity: lucidityProvider,
  cherryin: cherryinProvider,
  neosantara: neosantaraProvider,
  "amazon-nova": amazonNovaProvider,
  shengsuanyun: shengsuanyunProvider,
  "nabh-cloud": nabhCloudProvider,
  libertai: libertaiProvider,
  apertis: apertisProvider,
  modelverse: modelverseProvider,
  kymaapi: kymaapiProvider,
  "atria-asi": atriaAsiProvider,
  synap: synapProvider,
  "bee-heossi": beeHeossiProvider,
  miapi: miapiProvider,
  simplellm: simplellmProvider,
  aihubmix: aihubmixProvider,
  infron: infronProvider,
  zro: zroProvider,
  wallaby: wallabyProvider,
  impossibl: impossiblProvider,
  gonkarouter: gonkarouterProvider,
  vectoree: vectoreeProvider,
  routerplex: routerplexProvider,
  standardcompute: standardcomputeProvider,
  "hpc-ai": hpcAiProvider,
  "the-grid": theGridProvider,
  "reflection-ai": reflectionAiProvider,
  cometapi: cometapiProvider,
  "edenai-run": edenaiRunProvider,
  crusoecloud: crusoecloudProvider,
  "gmi-serving": gmiServingProvider,
  aiand: aiandProvider,
  coralbricks: coralbricksProvider,
  cortecs: cortecsProvider,
  tensormesh: tensormeshProvider,
  runanywhere: runanywhereProvider,
  "bilibili-index-translate": bilibiliIndexTranslateProvider,
  hanzo: hanzoProvider,
  unisound: unisoundProvider,
  "infini-ai": infiniAiProvider,
  router9: router9Provider,
  inferbase: inferbaseProvider,
  jamaibase: jamaibaseProvider,
  compactif: compactifProvider,
  helicone: heliconeProvider,
  therouter: theRouterProvider,
  hostinger: hostingerProvider,
  inferenceapis: inferenceApisProvider,
  parasail: parasailProvider,
  prisminference: prismInferenceProvider,
  openinfer: openInferProvider,
  scx: scxProvider,
  getnadir: getNadirProvider,
  "vispark-in": visparkInProvider,
  zerogpu: zeroGpuProvider,
  darkbloom: darkbloomProvider,
  clfaigateway: clfAiGatewayProvider,
  pipellm: pipeLlmProvider,
  matrixorigin: matrixOriginProvider,
  jiekou: jieKouProvider,
  tokenfactory: tokenFactoryProvider,
  tokenplus: tokenPlusProvider,
  tokenflux: tokenFluxProvider,
  merkium: merkiumProvider,
  "gonka-broker": gonkaBrokerProvider,
  moark: moarkProvider,
  munito: munitoProvider,
  "experiential-labs": experientialLabsProvider,
  openkodo: openKodoProvider,
  crazyrouter: crazyrouterProvider,
  dreamprompting: dreampromptingProvider,
  rewind: rewindProvider,
  moondream: moondreamProvider,
  "siliconflow-cn": siliconflowCnProvider,
  netwrck: netwrckProvider,
  amux: amuxProvider,
  apimart: apimartProvider,
  ifm: ifmProvider,
  ospreyai: ospreyaiProvider,
  refuseless: refuselessProvider,
  cubence: cubenceProvider,
  fenno: fennoProvider,
  packycode: packycodeProvider,
  "closeai-proxy": closeaiProxyProvider,
  dmxapi: dmxapiProvider,
  "88api": api88Provider,
  aicodewith: aicodewithProvider,
  aigocode: aigocodeProvider,
  aigc2d: aigc2dProvider,
  "aicoming-top": aicomingTopProvider,
  alltokens: alltokensProvider,
  teamorouter: teamorouterProvider,
  "uncensored-chat": uncensoredChatProvider,
  "lightning-ai": lightningAiProvider,
  apito: apitoProvider,
  wafer: waferProvider,
  openadapter: openadapterProvider,
  dit: ditProvider,
  tokenrouter: tokenrouterProvider,
  "token-kiosk": token_kioskProvider,
  "grok-cli": grok_cliProvider,
  "codebuddy-cn": codebuddy_cnProvider,
  "codebuddy-intl": codebuddy_intlProvider,
  pioneer: pioneerProvider,
  "zenmux-free": zenmux_freeProvider,
  sumopod: sumopodProvider,
  x5lab: x5labProvider,
  kenari: kenariProvider,
  navy: navyProvider,
  nara: naraProvider,
  xkiro: xkiroProvider,
  opper: opperProvider,
  requesty: requestyProvider,
  sealion: sealionProvider,
  routeway: routewayProvider,
  digitalocean: digitaloceanProvider,
  hcnsec: hcnsecProvider,
  promptql: promptqlProvider,
  hyperagent: hyperagentProvider,
  "muse-code": muse_codeProvider,
  "zylo-api": zyloApiProvider,
  unorouter: unorouterProvider,
  crowllm: crowllmProvider,
  "naga-ac": naga_acProvider,
  chatanywhere: chatanywhereProvider,
  poolside: poolsideProvider,
  fastrouter: fastrouterProvider,
  anyapi: anyapiProvider,
  bharatcode: bharatcodeProvider,
  beatapi: beatapiProvider,
  electronhub: electronhubProvider,
  llmgateway: llmgatewayProvider,
  lyceum: lyceumProvider,
  "llm-kiwi": llmKiwiProvider,
  literouter: literouterProvider,
  greenpt: greenptProvider,
  ainetcafe: ainetcafeProvider,
  evren: evrenProvider,
  cheapaimodel: cheapaimodelProvider,
  hengpan: hengpanProvider,
  obscurify: obscurifyProvider,
  onomeo: onomeoProvider,
  eurouter: eurouterProvider,
  unifically: unificallyProvider,
  piapi: piapiProvider,
  getgoapi: getgoapiProvider,
  laozhang: laozhangProvider,
  "y-api": yApiProvider,
  "mnn-ai": mnnAiProvider,
  "meganova-ai": meganovaAiProvider,
  mixlayer: mixlayerProvider,
  speka: spekaProvider,
  tokenreply: tokenreplyProvider,
  "yolo-auto": yoloAutoProvider,
  dxnt: dxntProvider,
  "cloudcode-one": cloudcodeOneProvider,
  ofoxai: ofoxaiProvider,
  zerolimitai: zerolimitaiProvider,
  helyxai: helyxaiProvider,
  auriko: aurikoProvider,
  "poixe-ai": poixeAiProvider,
  "naga-ai": nagaAiProvider,
  "chat-oripe": chatOripeProvider,
  freeinference: freeinferenceProvider,
  "free-ai": freeAiProvider,
  "void-ai": voidAiProvider,
  helixmind: helixmindProvider,
  tabitoken: tabitokenProvider,
  seekai: seekaiProvider,
  tokenmarket: tokenmarketProvider,
  tokenharbor: tokenharborProvider,
  jembatanai: jembatanaiProvider,
  aigrow: aigrowProvider,
  dagon: dagonProvider,
  telnyx: telnyxProvider,
  twinmind: twinmindProvider,
  syntx: syntxProvider,
  daoxe: daoxeProvider,
  gisoo: gisooProvider,
  pareto: paretoProvider,
  demonroute: demonrouteProvider,
  "inf-code": inf_codeProvider,
  paraloncloud: paraloncloudProvider,
  empiriolabs: empiriolabsProvider,
  atlascloud: atlascloudProvider,
  trustedrouter: trustedrouterProvider,
  ttoken: ttokenProvider,
  cloudgpu: cloudgpuProvider,
  subq: subqProvider,
  nace: naceProvider,
  llmtr: llmtrProvider,
  martllm: martllmProvider,
  voight: voightProvider,
  lunomi: lunomiProvider,
  droprouter: droprouterProvider,
  modapi: modapiProvider,
  scaledown: scaledownProvider,
  iteracompute: iteracomputeProvider,
  nodecode: nodecodeProvider,
  fluence: fluenceProvider,
  sparkray: sparkrayProvider,
  bf16: bf16Provider,
  atlara: atlaraProvider,
  "eu-jev": euJevProvider,
  aisenseapi: aisenseapiProvider,
  "coze-cn": cozeCnProvider,
  "fastgpt-cloud": fastgptCloudProvider,
  akashml: akashmlProvider,
  iask: iaskProvider,
  hopscotch: hopscotchProvider,
  scenepond: scenepondProvider,
  sidehop: sidehopProvider,
  ainestra: ainestraProvider,
  popnow: popnowProvider,
  nodehelix: nodehelixProvider,
  "aiapi-network": aiapiNetworkProvider,
};
