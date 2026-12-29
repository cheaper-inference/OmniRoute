import {
  getInstalledVersion,
  getLatestVersion,
  OPENWA_DEFAULT_PORT,
} from "@/lib/services/installers/openwa";
import { serviceStatusResponse } from "../../_shared/statusRoute";

export async function GET(): Promise<Response> {
  return serviceStatusResponse(
    "openwa",
    OPENWA_DEFAULT_PORT,
    getInstalledVersion,
    getLatestVersion
  );
}
