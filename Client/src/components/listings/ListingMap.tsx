import { Alert, Box, Typography } from "@mui/material";

type Props = {
  latitude: number | null;
  longitude: number | null;
  title: string;
};

const MAP_DELTA = 0.01;

function clampLongitude(value: number) {
  return Math.max(-180, Math.min(180, value));
}

function clampLatitude(value: number) {
  return Math.max(-90, Math.min(90, value));
}

export default function ListingMap({ latitude, longitude, title }: Props) {
  if (latitude == null || longitude == null) {
    return <Alert severity="info">Координаты для этого объявления пока не определены.</Alert>;
  }

  const lat = clampLatitude(latitude);
  const lon = clampLongitude(longitude);
  const left = clampLongitude(lon - MAP_DELTA);
  const right = clampLongitude(lon + MAP_DELTA);
  const top = clampLatitude(lat + MAP_DELTA);
  const bottom = clampLatitude(lat - MAP_DELTA);

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lon}`;

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Расположение на карте
      </Typography>
      <Box
        component="iframe"
        src={src}
        title={`Карта: ${title}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        sx={{ width: "100%", height: 260, border: 0, borderRadius: 1 }}
      />
    </Box>
  );
}
