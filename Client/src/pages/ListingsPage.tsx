import { Alert, Button, Card, CardContent, Grid2, MenuItem, Pagination, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { estimateListing, searchListings } from "../api/listings";
import ListingCard from "../components/listings/ListingCard";
import { useAuth } from "../hooks/useAuth";
import { Currency, ListingResponse, PageResponse, PropertyType, ValuationResponse } from "../types/api";
import { CURRENCIES, PROPERTY_TYPES } from "../types/constants";

export default function ListingsPage() {
  const { token } = useAuth();
  const [listings, setListings] = useState<PageResponse<ListingResponse>>();
  const [valuation, setValuation] = useState<ValuationResponse | null>(null);
  const [error, setError] = useState("");
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState<PropertyType | "">("");
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [page, setPage] = useState(1);

  useEffect(() => {
    void loadData().catch((e: Error) => setError(e.message));
  }, [page, currency]);

  async function loadData() {
    setError("");
    setListings(await searchListings({ page: page - 1, size: 10, currency, city, propertyType }));
  }

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}
      <Card>
        <CardContent>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12, md: 4 }}>
              <TextField value={city} onChange={(e) => setCity(e.target.value)} label="Город" fullWidth />
            </Grid2>
            <Grid2 size={{ xs: 12, md: 4 }}>
              <TextField value={propertyType} onChange={(e) => setPropertyType(e.target.value as PropertyType | "")} label="Тип" select fullWidth>
                <MenuItem value="">Все</MenuItem>
                {PROPERTY_TYPES.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
              </TextField>
            </Grid2>
            <Grid2 size={{ xs: 12, md: 2 }}>
              <TextField value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} label="Валюта" select fullWidth>
                {CURRENCIES.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
              </TextField>
            </Grid2>
            <Grid2 size={{ xs: 12, md: 2 }}>
              <Button fullWidth variant="contained" onClick={() => void loadData().catch((e: Error) => setError(e.message))}>Поиск</Button>
            </Grid2>
          </Grid2>
        </CardContent>
      </Card>

      {listings !== undefined && listings.content.length === 0 && (
        <Alert severity="info">
          Здесь только объявления со статусом APPROVED (после модерации). В логах anonymousUser для GET /api/listings — ожидаемо: каталог доступен без авторизации.
        </Alert>
      )}

      {listings?.content.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onEstimate={(id) => {
            if (!token) {
              setError("Для оценки нужно войти в аккаунт.");
              return;
            }
            setError("");
            void estimateListing(token, id).then(setValuation).catch((e: Error) => setError(e.message));
          }}
        />
      ))}

      {listings && listings.totalPages > 1 && (
        <Pagination page={page} count={listings.totalPages} onChange={(_, value) => setPage(value)} />
      )}

      {valuation && (
        <Card>
          <CardContent>
            <Typography variant="h6">Оценка рынка</Typography>
            <Typography>ID отчета: {valuation.reportId}</Typography>
            <Typography>Оценка (BYN): {valuation.estimatedPriceByn}</Typography>
            <Typography>Средняя цена за m2: {valuation.averagePricePerSquareMeter}</Typography>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
