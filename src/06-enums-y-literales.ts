enum EstadoPedido {
  Pendiente = "pendiente",
  Enviado = "enviado",
  Entregado = "entregado",
}

type Prioridad = "baja" | "media" | "alta";

function describirPedido(estado: EstadoPedido, prioridad: Prioridad): string {
  return `Pedido ${estado}; prioridad ${prioridad}`;
}

console.log("Estado disponible:", EstadoPedido.Pendiente);
console.log(describirPedido(EstadoPedido.Enviado, "alta"));
console.log(describirPedido(EstadoPedido.Entregado, "baja"));
