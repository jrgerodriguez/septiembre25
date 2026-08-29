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

export async function eliminarPedido(pedidoId: string): Promise<{ error: string | null }> {

    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "No tienes permiso para hacer esto." };
    }

    //Obtener las url de las imagenes del bucket
    const {data: camisas_urls, error: errorCamisas} = await supabase
    .from("camisas")
    .select("imagen_url")
    .eq("pedido_id", pedidoId)

    if (errorCamisas) {
        return { error: errorCamisas.message };
    }

    //Reemplazar la url completa con solo el nombre del archivo
    const camisasNombreCorrecto: (string)[] = camisas_urls
    .filter((camisa) => camisa.imagen_url !== null)
    .map((camisa) => 
        camisa.imagen_url.split("/").pop()
    )

    //Borrar el pedido y camisas on cascade
    const {error} = await supabase
        .from("pedidos")
        .delete()
        .eq("id", pedidoId)

    if (error) {
        return { error: error.message };
    }

    //Borrar las imagenes del bucket
    if (camisasNombreCorrecto.length > 0) {
        const { error: errorStorage } = await supabase.storage.from("camisas_fotos").remove(camisasNombreCorrecto);

        if (errorStorage) {
            console.error("Error al borrar imágenes del bucket:", errorStorage);
        }
    }

    revalidatePath("/dashboard");
    return { error: null };
}