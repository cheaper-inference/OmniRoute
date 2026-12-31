import { getCombos } from "@/lib/db/combos";
import { projectComboCollectionWithCapabilities } from "@/app/api/v1/combos/projectCombo";

export async function comboMetadataResponse(): Promise<Response> {
  try {
    const combos = await getCombos();
    const allCombos = Array.isArray(combos) ? combos : [];
    const data = projectComboCollectionWithCapabilities(allCombos);

    return new Response(JSON.stringify({ object: "list", data, combos: data }), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to fetch combos" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
