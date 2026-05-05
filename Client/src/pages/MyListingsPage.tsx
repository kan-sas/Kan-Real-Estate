import { Alert, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { deleteListing, myListings, updateListing } from "../api/listings";
import ListingEditDialog from "../components/forms/ListingEditDialog";
import ListingCard from "../components/listings/ListingCard";
import { useAuth } from "../hooks/useAuth";
import { Currency, ListingPayload, ListingResponse, PageResponse } from "../types/api";
import { CURRENCIES } from "../types/constants";

export default function MyListingsPage() {
  const { token } = useAuth();
  const [data, setData] = useState<PageResponse<ListingResponse>>();
  const [selected, setSelected] = useState<ListingResponse | null>(null);
  const [error, setError] = useState("");
  const [currency, setCurrency] = useState<Currency>("EUR");

  async function load() {
    if (!token) return;
    setData(await myListings(token, currency));
  }

  useEffect(() => {
    void load().catch((e: Error) => setError(e.message));
  }, [token, currency]);

  async function handleUpdate(payload: ListingPayload) {
    if (!token || !selected) return;
    await updateListing(token, selected.id, payload);
    await load();
  }

  async function handleDelete(id: string) {
    if (!token) return;
    await deleteListing(token, id);
    await load();
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Мои объявления</Typography>
      <TextField
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        label="Валюта"
        select
        sx={{ maxWidth: 220 }}
      >
        {CURRENCIES.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
      </TextField>
      {error && <Alert severity="error">{error}</Alert>}
      {data?.content.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onEdit={setSelected}
          onDelete={(id) => void handleDelete(id).catch((e: Error) => setError(e.message))}
        />
      ))}
      <ListingEditDialog
        listing={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        onSave={(payload) => handleUpdate(payload).catch((e: Error) => setError(e.message))}
      />
    </Stack>
  );
}
