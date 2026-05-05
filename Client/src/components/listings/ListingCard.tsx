import { Box, Button, Card, CardActions, CardContent, Chip, Stack, Typography } from "@mui/material";
import { ListingResponse } from "../../types/api";
import ListingMap from "./ListingMap";

type Props = {
  listing: ListingResponse;
  onEstimate?: (id: string) => void;
  onEdit?: (listing: ListingResponse) => void;
  onDelete?: (id: string) => void;
};

export default function ListingCard({ listing, onEstimate, onEdit, onDelete }: Props) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6">{listing.title}</Typography>
          <Stack direction="row" spacing={1}>
            {listing.conversionError && (
              <Chip size="small" color="warning" label="Курс недоступен" />
            )}
            <Chip size="small" label={listing.status} />
          </Stack>
        </Stack>
        <Typography color="text.secondary">
          {listing.city}, {listing.street} {listing.house}
        </Typography>
        <Typography mt={1}>
          {listing.price} {listing.currency} ({listing.priceByn} BYN) | {listing.area} m2 | {listing.propertyType}
        </Typography>
        {listing.photoUrls?.length > 0 && (
          <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap", gap: 1 }}>
            {listing.photoUrls.map((url, index) => (
              <Box
                key={`${index}-${url}`}
                component="img"
                src={url}
                alt=""
                referrerPolicy="no-referrer"
                sx={{
                  width: 160,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 1,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "action.hover"
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            ))}
          </Stack>
        )}
        <ListingMap latitude={listing.latitude} longitude={listing.longitude} title={listing.title} />
      </CardContent>
      <CardActions>
        {onEstimate && <Button onClick={() => onEstimate(listing.id)}>Оценить</Button>}
        {onEdit && <Button onClick={() => onEdit(listing)}>Редактировать</Button>}
        {onDelete && <Button color="error" onClick={() => onDelete(listing.id)}>Удалить</Button>}
      </CardActions>
    </Card>
  );
}
