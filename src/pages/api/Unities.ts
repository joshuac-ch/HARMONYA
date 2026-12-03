import type { APIRoute } from "astro";
import { UnitError, unitsService } from "@/modules/units";

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const unit = await unitsService.create(body);

    return new Response(JSON.stringify(unit), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    if (error instanceof UnitError) {
      return new Response(
        JSON.stringify({
          error: error.message,
          code: error.code,
        }),
        {
          status: error.status,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    console.error(error);

    return new Response(
      JSON.stringify({ error: "Error creando unidad" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
