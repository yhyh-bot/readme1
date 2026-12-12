import axios from "axios";
import { fetchAuthSession } from "aws-amplify/auth";
import type { Item } from "../types/Item";

// Shape of a product as returned by the API
type DummyProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

// Shape of the list response from the API
type DummyProductList = {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
};

// Axios client that all requests go through, with the API's base address
const client = axios.create({
  baseURL: "https://93cp3nxh48.execute-api.us-east-1.amazonaws.com",
});

// Gets the signed-in user's token and builds the Authorization header
const getAuthConfig = async () => {
  const session = await fetchAuthSession();

  const idToken = session.tokens?.idToken?.toString();

  // Stop if the user isn't signed in
  if (!idToken) {
    throw new Error("No IdToken available for authorization");
  }

  return {
    headers: {
      Authorization: idToken,
    },
  };
};

// Converts an API product into the Item format your app uses
// (the API calls the image "thumbnail", your app calls it "imageUrl")
const convertProduct = (product: DummyProduct): Item => ({
  id: String(product.id),
  title: product.title,
  description: product.description,
  price: product.price,
  imageUrl: product.thumbnail,
});

// Get all products (up to 30)
const getAll = async (): Promise<Item[]> => {
  const response = await client.get<DummyProductList>(
    "/products?limit=30",
    await getAuthConfig()
  );

  return response.data.products.map(convertProduct);
};

// Get one product by its ID
const get = async (id: string): Promise<Item> => {
  const response = await client.get<DummyProduct>(
    `/products/${id}`,
    await getAuthConfig()
  );

  return convertProduct(response.data);
};

// Create a new product
const create = async (item: Item): Promise<Item> => {
  const response = await client.post<DummyProduct>(
    "/products/add",
    {
      title: item.title,
      description: item.description,
      price: item.price,
      thumbnail: item.imageUrl,
    },
    await getAuthConfig()
  );

  return convertProduct(response.data);
};

// Update an existing product
const update = async (item: Item): Promise<Item> => {
  const response = await client.put<DummyProduct>(
    `/products/${item.id}`,
    {
      title: item.title,
      description: item.description,
      price: item.price,
      thumbnail: item.imageUrl,
    },
    await getAuthConfig()
  );

  return convertProduct(response.data);
};

// Delete a product ("delete" is a reserved word, so the function is called remove)
const remove = async (id: string): Promise<void> => {
  await client.delete(
    `/products/${id}`,
    await getAuthConfig()
  );
};

// Bundles all the functions so other files can use ItemService.getAll(), etc.
const ItemService = {
  getAll,
  get,
  create,
  update,
  delete: remove,
};

export default ItemService;