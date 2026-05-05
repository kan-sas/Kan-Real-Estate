import { Alert, Card, CardContent, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { createListing } from "../api/listings";
import ListingForm from "../components/forms/ListingForm";
import { useAuth } from "../hooks/useAuth";
import { ListingPayload } from "../types/api";

export default function CreateListingPage() {
  const { token } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleCreate(payload: ListingPayload) {
    if (!token) return;
    setError("");
    await createListing(token, payload);
    setMessage("Объявление создано");
  }

  return (
    <Stack spacing={2}>
      {message && <Alert severity="success">{message}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}
      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Новое объявление</Typography>
          <ListingForm submitLabel="Создать" onSubmit={(p) => handleCreate(p).catch((e: Error) => setError(e.message))} />
        </CardContent>
      </Card>
    </Stack>
  );
}
