import type { Item } from '../types/Item';
import { Card } from '../components/Card';
import { Link } from 'react-router-dom';

// Hard-coded list of items shown on the page
const items: Item[] = [
  {
    id: "dd",
    title: "CHANEL No. 5",
    description: "High performance laptop",
    price: 999,
    imageUrl: "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/C/CHANEL/337229/87479-media_swatch.jpg"
  },
  {
    id: "HH",
    title: "DIOR SAUVAGE",
    description: "High performance phone",
    price: 999,
    imageUrl: "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/D/DIOR/783113/385012-media_swatch.jpeg"
  },
  {
    id: "PP",
    title: "TOM FORD BLACK ORCHID",
    description: "High performance PC",
    price: 999,
    imageUrl: "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/T/TOM_FORD/159531/24924-media_swatch.jpg"
  }
];

// Items page: shows every item as a card in a grid
export default function Items() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Items</h1>

      {/* 1 column on mobile, 3 columns on larger screens */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Makes one Card for each item in the list */}
        {items.map(item => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.imageUrl}
            price={item.price}
          >
            {/* Link to this item's own page (for example /items/dd) */}
            <Link
              to={`/items/${item.id}`}
              className="inline-block bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700"
            >
              View Item
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}