import { Link } from "react-router-dom";
import type { Item } from '../types/Item';

const items: Item[] = [
  { id: "dd", title: "Laptop", description: "High performance laptop", price: 999, imageUrl: "https://fabrikbrands.com/wp-content/uploads/Hero_Brand-Identity-Questionnaire-scaled-1155x770.jpg" },
  { id: "HH", title: "Phone", description: "High performance phone", price: 999, imageUrl: "/images/phone.jpg" },
  { id: "PP", title: "PC", description: "High performance PC", price: 999, imageUrl: "/images/pc.jpg" }
];

export default function Items() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Items</h1>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <Link to={`/items/${item.id}, $${item.title}, ${item.description}, ${item.price}, ${item.imageUrl}`}>
              {item.title}  
              {item.imageUrl}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
