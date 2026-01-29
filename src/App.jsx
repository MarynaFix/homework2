import "./App.css";
import Greeting from "./components/greeting";
import ShoppingList from "./shoppingList";
import OrderStatus from "./components/orderStatus";

function App() {
  const products = [
    "Laptop",
    "Tablet",
    "Phone",
    "Maus",
    "Keyboard",
    "Headphones",
  ];

  const orders = [
    { orderId: 123, status: "shipped" },
    { orderId: 124, status: "delivered" },
    { orderId: 125, status: "shipped" },
    { orderId: 126, status: "processed" },
    { orderId: 127, status: "delivered" },
  ];

  return (
    <div>
      <Greeting name="Alice" />
      <ShoppingList items={products} />
      <OrderStatus orders={orders} />
    </div>
  );
}

export default App;
