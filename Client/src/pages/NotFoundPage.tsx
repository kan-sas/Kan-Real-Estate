import { Button, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">404</Typography>
      <Typography>Страница не найдена</Typography>
      <Button component={RouterLink} to="/" variant="contained">На главную</Button>
    </Stack>
  );
}
