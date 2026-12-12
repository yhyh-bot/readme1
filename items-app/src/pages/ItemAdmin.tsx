
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuthenticator } from "@aws-amplify/ui-react";

import type { Item } from "../types/Item";
import itemService from "../services/itemService";

import { Container, Section } from "../components/Layout";
import { Heading, Text } from "../components/Typography";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

export default function ItemAdmin() {

  // Check the signed-in user
  const { user } = useAuthenticator();

  // Only allow the administrator
  const isAdmin =
    user?.signInDetails?.loginId === "admin@example.com";

  // Redirect other users to the home page
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    price: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const loadItems = async () => {
    try {
      const data = await itemService.getAll();
      setItems(data);
    } catch (err) {
      console.error("Failed to load items", err);
      setError("Failed to load items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormError("");
  };

  const handleSave = async () => {

    if (isEditing && !formData.id) {
      setFormError("Item ID is missing");
      return;
    }

    if (
      !formData.title ||
      !formData.description ||
      !formData.price
    ) {
      setFormError("Title, description and price are required");
      return;
    }

    const itemToSave: Item = {
      id: formData.id,
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      imageUrl: "",
    };

    try {
      if (isEditing) {
        await itemService.update(itemToSave);
      } else {
        await itemService.create(itemToSave);
      }

      setFormData({
        id: "",
        title: "",
        description: "",
        price: "",
      });

      setIsEditing(false);
      setFormError("");

      await loadItems();

    } catch (err) {
      console.error("Failed to save item", err);
      setFormError("Failed to save item");
    }
  };

  const handleUpdate = (item: Item) => {
    setFormData({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price.toString(),
    });

    setIsEditing(true);
  };

  const handleDelete = async (itemId: string) => {

    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await itemService.delete(itemId);
      await loadItems();

    } catch (err) {
      console.error("Failed to delete item", err);
      setError("Failed to delete item");
    }
  };

  if (loading) {
    return (
      <Container>
        <Section>
          <Text>Items are loading...</Text>
        </Section>
      </Container>
    );
  }

  return (
    <Container>

      <Section>
        <Heading level={1}>Item Admin</Heading>
      </Section>

      <Section>
        <Heading level={2}>Manage Items</Heading>

        <Input
          label="Item ID"
          name="id"
          type="text"
          placeholder="Enter Item ID"
          value={formData.id}
          onChange={handleInputChange}
          disabled={isEditing}
        />

        <Input
          label="Item Title"
          name="title"
          type="text"
          placeholder="Enter Item Title"
          value={formData.title}
          onChange={handleInputChange}
        />

        <Input
          label="Item Description"
          name="description"
          type="text"
          placeholder="Enter Item Description"
          value={formData.description}
          onChange={handleInputChange}
        />

        <Input
          label="Item Price"
          name="price"
          type="number"
          step="0.01"
          placeholder="Enter Item Price"
          value={formData.price}
          onChange={handleInputChange}
        />

        {formError && <Text>{formError}</Text>}
        {error && <Text>{error}</Text>}

        <Button variant="success" onClick={handleSave}>
          {isEditing ? "Update Item" : "Save Item"}
        </Button>

        <Button
          variant="alert"
          onClick={() => {
            setFormData({
              id: "",
              title: "",
              description: "",
              price: "",
            });

            setIsEditing(false);
            setFormError("");
          }}
        >
          Clear Form
        </Button>

      </Section>

      <Section>
        <Heading level={2}>All Items</Heading>

        {items.map((item) => (
          <Card key={item.id}>

            <Heading level={3}>{item.title}</Heading>

            <Text>{item.description}</Text>

            <Text>£{item.price.toFixed(2)}</Text>

            <Button onClick={() => handleUpdate(item)}>
              Update
            </Button>

            <Button
              variant="alert"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </Button>

          </Card>
        ))}

      </Section>

    </Container>
  );
}
