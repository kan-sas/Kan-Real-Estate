import { Alert, Button, Card, CardContent, Grid2, Stack, TextField, Typography } from "@mui/material";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function onLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    await login(String(fd.get("email")), String(fd.get("password")));
    setMessage("Вход выполнен");
    navigate("/profile");
  }

  async function onRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    await register({
      email: String(fd.get("email")),
      password: String(fd.get("password")),
      firstName: String(fd.get("firstName")),
      lastName: String(fd.get("lastName")),
      phone: String(fd.get("phone") ?? "")
    });
    setMessage("Регистрация прошла успешно");
    navigate("/profile");
  }

  return (
    <Stack spacing={2}>
      {message && <Alert severity="success">{message}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}
      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Stack component="form" spacing={2} onSubmit={(e) => void onLogin(e).catch((err: Error) => setError(err.message))}>
                <Typography variant="h6">Вход</Typography>
                <TextField name="email" label="Email" type="email" required />
                <TextField name="password" label="Пароль" type="password" required />
                <Button variant="contained" type="submit">Войти</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Stack component="form" spacing={2} onSubmit={(e) => void onRegister(e).catch((err: Error) => setError(err.message))}>
                <Typography variant="h6">Регистрация</Typography>
                <TextField name="email" label="Email" type="email" required />
                <TextField name="password" label="Пароль" type="password" required />
                <TextField name="firstName" label="Имя" required />
                <TextField name="lastName" label="Фамилия" required />
                <TextField name="phone" label="Телефон" />
                <Button variant="contained" type="submit">Зарегистрироваться</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Stack>
  );
}
