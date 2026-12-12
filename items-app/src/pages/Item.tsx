import { Card } from "../components/Card"

import { useParams } from "react-router-dom"
export default function Item() {
const { id } = useParams()
const title = id === "dd" ? "CHANEL No. 5" : id === "HH" ? "DIOR SAUVAGE" : id === "PP" ? "TOM FORD BLACK ORCHID" : "Unknown Item"
const description = id === "dd" ? "High performance laptop" : id === "HH" ? "High performance phone" : id === "PP" ? "High performance PC" : "No description available"
const price = id === "dd" ? 999 : id === "HH" ? 999 : id === "PP" ? 999 : 0
const imageUrl = id === "dd" ? "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/C/CHANEL/337229/87479-media_swatch.jpg" : id === "HH" ? "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/D/DIOR/783113/385012-media_swatch.jpeg" : id === "PP" ? "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/T/TOM_FORD/159531/24924-media_swatch.jpg" : ""

return (
<div>
<h1>Item Page</h1>
<p>Viewing item with ID: {id} {title} {description} £{price} {imageUrl}</p>
<Card
        title={title}
        description={description}
        image={imageUrl}
      >
        <p>Price: £{price}</p>
      </Card>
    
</div>
)


 
}





