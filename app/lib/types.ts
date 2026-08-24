export type Pedido = {
    nombre: string,
    whatsapp: string
}

export type Camisa = {
    pedido_id: string, 
    color: string,
    talla: string, 
    detalles: string | null, 
    imagen_url: string | null,
}