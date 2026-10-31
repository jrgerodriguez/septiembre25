import { supabase } from "@/lib/supabase/server";

// Vercel Cron llama esta ruta una vez al día para que Supabase
// registre actividad y no pause el proyecto del plan gratis.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  // Vercel manda este header automáticamente si CRON_SECRET está definido.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { error } = await supabase.from("pedidos").select("id").limit(1);

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true, at: new Date().toISOString() });
}
