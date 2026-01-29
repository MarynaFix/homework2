function ShoppingList({ items }) {
  if (items.length === 0) {
    return <p>Shopping list is empty</p>;
  }
  return (
    <div>
      <ul>
        {items.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
    </div>
  );
}
export default ShoppingList;
