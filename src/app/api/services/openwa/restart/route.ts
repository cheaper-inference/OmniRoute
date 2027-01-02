import { handleServiceStart } from "../../_shared/serviceStartRoute";
import { getOrInitSupervisor } from "../_lib";

export async function POST(): Promise<Response> {
  return handleServiceStart("openwa", "open-wa is not installed.", getOrInitSupervisor, "restart");
}
