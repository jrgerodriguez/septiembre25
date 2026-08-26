"use server"

import { Pedido, Camisa } from "../types";
import { supabase } from "../supabase/server";

type EstadoFormulario = {
  error: string | null;
  errorTipo: "imagen" | "general" | null;
  success: boolean;
};

async function crearCamisas(pedidoId: string, formData: FormData): Promise<{ error: string | null; errorTipo: "imagen" | "general" | null }> {

    const colores = formData.getAll("color") as string[];
    const tallas = formData.getAll("talla") as string[];
    const detalles = formData.getAll("detalles") as string[];
    const imagenes = formData.getAll("imagen") as File[];

    const maxImageSize = 5 * 1024 * 1024

    const resultados = await Promise.allSettled(
        imagenes.map(async (imagen) => {

            const nombreLimpio = imagen.name.replace(/[^a-zA-Z0-9._-]/g, "_");
            const nombreArchivo = `${crypto.randomUUID()}-${nombreLimpio}`;

            if (imagen.size > maxImageSize) {
                throw new Error(`La imagen ${nombreArchivo} supera los 5mb`)
            }

            const { data, error: uploadError } = await supabase.storage
                .from("camisas_fotos")
                .upload(nombreArchivo, imagen);

            if (uploadError) {
                throw new Error(uploadError.message);
            }

            const { data: urlData } = supabase.storage
                .from("camisas_fotos")
                .getPublicUrl(data.path);

            return { path: data.path, url: urlData.publicUrl };
        })
    );

    const urls: (string | null)[] = resultados.map((resultado) =>
        resultado.status === "fulfilled" ? resultado.value.url : null
    );

    const rutasSubidas = resultados
        .filter((resultado) => resultado.status === "fulfilled")
        .map((resultado) => resultado.value.path);

    const huboFalloDeImagen = urls.some((url) => url === null);

    const camisas: Camisa[] = colores.map((color, i) => {
        return {
            pedido_id: pedidoId,
            color,
            talla: tallas[i],
            detalles: detalles[i],
            imagen_url: urls[i],
        };
    })

    const { error } = await supabase.from("camisas").insert(camisas);

    if (error) {
        console.error("Error al insertar camisas:", error);

        if (rutasSubidas.length > 0) {
            await supabase.storage.from("camisas_fotos").remove(rutasSubidas);
        }

        return { error: error.message, errorTipo: "general" };
    }

    if (huboFalloDeImagen) {
        return { error: "Una o más imágenes no se pudieron subir.", errorTipo: "imagen" };
    }

    return { error: null, errorTipo: null };
}

export async function crearNuevoPedido(prevState: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {

    const pedidoId = crypto.randomUUID();

    const pedido: Pedido & { id: string } = {
        id: pedidoId,
        nombre: formData.get("nombre") as string,
        whatsapp: formData.get("whatsapp") as string,
    };

    if (!pedido.whatsapp) {
        return { error: "El número de WhatsApp es obligatorio.", errorTipo: "general", success: false }
    }

    const { error } = await supabase
    .from("pedidos")
    .insert(pedido)

    if(error) {
        console.error("Error al insertar pedido:", error);
        return { error: error.message, errorTipo: "general", success: false }
    }

    const resultadoCamisas = await crearCamisas(pedidoId, formData)

    if(resultadoCamisas.error && resultadoCamisas.errorTipo === "general") {
        return { error: resultadoCamisas.error, errorTipo: resultadoCamisas.errorTipo, success: false }
    }

    return { error: null, errorTipo: null, success: true };
}