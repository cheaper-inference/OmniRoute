import { handleServiceStart } from "../../_shared/serviceStartRoute";
import { getOrInitSupervisor } from "../_lib";

export async function POST(): Promise<Response> {
  return handleServiceStart("9router", "9router is not installed.", getOrInitSupervisor, "restart");
}
