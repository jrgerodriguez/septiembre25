"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../supabase/auth";
import { Estado } from "../types";

const ESTADOS_VALIDOS: Estado[] = ["nuevo", "en_proceso", "completado"];

export async function actualizarEstadoPedido(pedidoId: string, estado: Estado): Promise<{ error: string | null }> {
    if (!ESTADOS_VALIDOS.includes(estado)) {
        return { error: "Estado inválido." };
    }

    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "No tienes permiso para hacer esto." };
    }

    const { error } = await supabase
        .from("pedidos")
        .update({ estado })
        .eq("id", pedidoId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/dashboard");
    return { error: null };
}
