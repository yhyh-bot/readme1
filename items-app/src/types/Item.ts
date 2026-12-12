// The shape of an item used across the app.
// Every item must have all of these fields.
export type Item = {
  id: string;           // unique ID (for example "dd")
  title: string;        // item name
  description: string;  // short description
  price: number;        // price in pounds
  imageUrl: string;     // web address of the image
};