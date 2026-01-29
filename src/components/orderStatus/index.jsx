function OrderStatus({ orders }) {
  return (
    <div>
      {orders.map((order) => {
        return (
          <h1 key={order.orderId}>
            Order #{order.orderId}: {order.status}
          </h1>
        );
      })}
    </div>
  );
}
export default OrderStatus;
