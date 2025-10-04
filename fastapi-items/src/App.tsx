import React, { useEffect, useState } from "react";
import { Item } from "./types";
import { getItems, createItem, updateItem, deleteItem } from "./api";

const App: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  // Fetch items
  const fetchItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Create item
  const handleCreate = async () => {
    if (!name) return;
    await createItem({ name, price });
    setName("");
    setPrice(0);
    fetchItems();
  };

  // Update item
  const handleUpdate = async (item: Item) => {
    const newName = prompt("New name:", item.name) || item.name;
    const newPrice = parseFloat(prompt("New price:", item.price.toString()) || item.price.toString());
    await updateItem(item.id, { name: newName, price: newPrice });
    fetchItems();
  };

  // Delete item
  const handleDelete = async (id: number) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Items CRUD</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value))}
        />
        <button onClick={handleCreate}>Create Item</button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price.toFixed(2)}
            <button onClick={() => handleUpdate(item)}>Update</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
