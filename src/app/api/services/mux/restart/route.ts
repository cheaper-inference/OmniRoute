import { handleServiceStart } from "../../_shared/serviceStartRoute";
import { getOrInitSupervisor } from "../_lib";

export async function POST(): Promise<Response> {
  return handleServiceStart("mux", "Mux is not installed.", getOrInitSupervisor, "restart");
}
