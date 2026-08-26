export type Pedido = {
    nombre: string,
    whatsapp: string
}

export type Estado = "nuevo" | "en_proceso" | "completado";

export type PedidoGuardado = Pedido & {
    id: string,
    estado: Estado,
    created_at: string,
}

export type Camisa = {
    pedido_id: string,
    color: string,
    talla: string,
    detalles: string | null,
    imagen_url: string | null,
}

export type CamisaGuardada = Camisa & {
    id: string,
}

export type PedidoConCamisas = PedidoGuardado & {
    camisas: CamisaGuardada[],
}
