/**
 * APIKEY provider catalog barrel — merges the semantic family files into one object
 * (god-file decomposition). Pure data; spread preserves every entry. Keys are now grouped
 * by provider family (was historical-accretion order); lookups are by-key so this is a
 * cosmetic-only iteration-order change (e.g. the dashboard blocked-providers grid).
 */
import { APIKEY_PROVIDERS_GATEWAYS } from "./gateways";
import { APIKEY_PROVIDERS_BEATAPI } from "./beatapi";
import { APIKEY_PROVIDERS_BHARATCODE } from "./bharatcode";
import { APIKEY_PROVIDERS_BF16 } from "./bf16";
import { APIKEY_PROVIDERS_EMPIRIOLABS } from "./empiriolabs";
import { APIKEY_PROVIDERS_TRUSTEDROUTER } from "./trustedrouter";
import { APIKEY_PROVIDERS_FLEXAI } from "./flexai";
import { APIKEY_PROVIDERS_FASTRUN } from "./fastrun";
import { APIKEY_PROVIDERS_FLATKEY } from "./flatkey";
import { APIKEY_PROVIDERS_NODEHELIX } from "./nodehelix";
import { APIKEY_PROVIDERS_LXMONE } from "./lxmone";
import { APIKEY_PROVIDERS_FRONTIER } from "./frontier-labs";
import { APIKEY_PROVIDERS_INFERENCE } from "./inference-hosts";
import { APIKEY_PROVIDERS_ENTERPRISE } from "./enterprise-cloud";
import { APIKEY_PROVIDERS_REGIONAL } from "./regional";
import { APIKEY_PROVIDERS_SPECIALTY } from "./specialty-media";
import { APIKEY_PROVIDERS_COVERAGE_N1 } from "./coverage-n1";
import { APIKEY_PROVIDERS_COVERAGE_C1 } from "./coverage-c1";
import { APIKEY_PROVIDERS_COVERAGE_C2 } from "./coverage-c2";
import { APIKEY_PROVIDERS_COVERAGE_N2 } from "./coverage-n2";
import { APIKEY_PROVIDERS_COVERAGE_N3 } from "./coverage-n3";
import { APIKEY_PROVIDERS_COVERAGE_C3 } from "./coverage-c3";
import { APIKEY_PROVIDERS_COVERAGE_N5 } from "./coverage-n5";
import { APIKEY_PROVIDERS_COVERAGE_INFERBASE } from "./coverage-inferbase";
import { APIKEY_PROVIDERS_COVERAGE_JAMAIBASE } from "./coverage-jamaibase";
import { APIKEY_PROVIDERS_COVERAGE_C4 } from "./coverage-c4";
import { APIKEY_PROVIDERS_COVERAGE_C5 } from "./coverage-c5";
import { APIKEY_PROVIDERS_COVERAGE_C6 } from "./coverage-c6";
import { APIKEY_PROVIDERS_COVERAGE_N4 } from "./coverage-n4";
import { APIKEY_PROVIDERS_RADAR_V2_09_W01 } from "./radar-v2-09-w01";
import { APIKEY_PROVIDERS_RADAR_V2_09_W02 } from "./radar-v2-09-w02";
import { APIKEY_PROVIDERS_COVERAGE_W20C } from "./coverage-w20c";
import { APIKEY_PROVIDERS_RADAR_V2_09_W05 } from "./radar-v2-09-w05";
import { APIKEY_PROVIDERS_RADAR_V2_09_W03 } from "./radar-v2-09-w03";
import { APIKEY_PROVIDERS_COVERAGE_M3 } from "./coverage-m3";
import { APIKEY_PROVIDERS_COVERAGE_M4 } from "./coverage-m4";
import { APIKEY_PROVIDERS_COVERAGE_D1 } from "./coverage-d1";
import { APIKEY_PROVIDERS_COVERAGE_W12 } from "./coverage-w12";

export const APIKEY_PROVIDERS = {
  ...APIKEY_PROVIDERS_GATEWAYS,
  ...APIKEY_PROVIDERS_BEATAPI,
  ...APIKEY_PROVIDERS_BHARATCODE,
  ...APIKEY_PROVIDERS_BF16,
  ...APIKEY_PROVIDERS_EMPIRIOLABS,
  ...APIKEY_PROVIDERS_TRUSTEDROUTER,
  ...APIKEY_PROVIDERS_FLEXAI,
  ...APIKEY_PROVIDERS_FASTRUN,
  ...APIKEY_PROVIDERS_FLATKEY,
  ...APIKEY_PROVIDERS_NODEHELIX,
  ...APIKEY_PROVIDERS_LXMONE,
  ...APIKEY_PROVIDERS_FRONTIER,
  ...APIKEY_PROVIDERS_INFERENCE,
  ...APIKEY_PROVIDERS_ENTERPRISE,
  ...APIKEY_PROVIDERS_REGIONAL,
  ...APIKEY_PROVIDERS_SPECIALTY,
  ...APIKEY_PROVIDERS_COVERAGE_N1,
  ...APIKEY_PROVIDERS_COVERAGE_C1,
  ...APIKEY_PROVIDERS_COVERAGE_C2,
  ...APIKEY_PROVIDERS_COVERAGE_N2,
  ...APIKEY_PROVIDERS_COVERAGE_N3,
  ...APIKEY_PROVIDERS_COVERAGE_C3,
  ...APIKEY_PROVIDERS_COVERAGE_N5,
  ...APIKEY_PROVIDERS_COVERAGE_INFERBASE,
  ...APIKEY_PROVIDERS_COVERAGE_JAMAIBASE,
  ...APIKEY_PROVIDERS_COVERAGE_C4,
  ...APIKEY_PROVIDERS_COVERAGE_C5,
  ...APIKEY_PROVIDERS_COVERAGE_C6,
  ...APIKEY_PROVIDERS_COVERAGE_N4,
  ...APIKEY_PROVIDERS_RADAR_V2_09_W01,
  ...APIKEY_PROVIDERS_RADAR_V2_09_W02,
  ...APIKEY_PROVIDERS_COVERAGE_W20C,
  ...APIKEY_PROVIDERS_RADAR_V2_09_W05,
  ...APIKEY_PROVIDERS_RADAR_V2_09_W03,
  ...APIKEY_PROVIDERS_COVERAGE_M3,
  ...APIKEY_PROVIDERS_COVERAGE_M4,
  ...APIKEY_PROVIDERS_COVERAGE_W12,
  ...APIKEY_PROVIDERS_COVERAGE_D1,
};
