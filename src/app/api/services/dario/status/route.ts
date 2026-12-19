import {
  getInstalledVersion,
  getLatestVersion,
  DARIO_DEFAULT_PORT,
} from "@/lib/services/installers/dario";
import { serviceStatusResponse } from "../../_shared/statusRoute";

export async function GET(): Promise<Response> {
  return serviceStatusResponse("dario", DARIO_DEFAULT_PORT, getInstalledVersion, getLatestVersion);
}
