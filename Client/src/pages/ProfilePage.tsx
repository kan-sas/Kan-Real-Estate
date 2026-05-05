import { Alert, Avatar, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMe, updateMe } from "../api/users";
import { useAuth } from "../hooks/useAuth";
import { UserResponse } from "../types/api";

export default function ProfilePage() {
  const { tokenData, token, logout, updateCurrentUser } = useAuth();
  const updateUserRef = useRef(updateCurrentUser);
  updateUserRef.current = updateCurrentUser;

  const [profile, setProfile] = useState<UserResponse | null>(tokenData?.user ?? null);
  const [firstName, setFirstName] = useState(tokenData?.user?.firstName ?? "");
  const [lastName, setLastName] = useState(tokenData?.user?.lastName ?? "");
  const [phone, setPhone] = useState(tokenData?.user?.phone ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    void fetchMe(token)
      .then((me) => {
        if (cancelled) return;
        setProfile(me);
        setFirstName(me.firstName);
        setLastName(me.lastName);
        setPhone(me.phone ?? "");
        updateUserRef.current(me);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function handleSave() {
    if (!token) return;
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const updated = await updateMe(token, {
        firstName,
        lastName,
        phone: phone.trim() || undefined
      });
      setProfile(updated);
      setFirstName(updated.firstName);
      setLastName(updated.lastName);
      setPhone(updated.phone ?? "");
      updateCurrentUser(updated);
      setSuccess("Профиль обновлен");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  // ✅ Перенесено сюда — после всех хуков
  if (!tokenData) return null;

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Card>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar>{(profile?.firstName?.[0] ?? tokenData.user.firstName[0]).toUpperCase()}</Avatar>
            <Stack>
              <Typography variant="h6">{profile?.firstName ?? tokenData.user.firstName} {profile?.lastName ?? tokenData.user.lastName}</Typography>
              <Typography color="text.secondary">{profile?.email ?? tokenData.user.email}</Typography>
              <Typography color="text.secondary">Role: {profile?.role ?? tokenData.user.role}</Typography>
            </Stack>
          </Stack>
          <Stack spacing={2} sx={{ mt: 2, maxWidth: 460 }}>
            <TextField label="Имя" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <TextField label="Фамилия" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <TextField label="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Button variant="contained" onClick={() => void handleSave()} disabled={saving}>
              Сохранить профиль
            </Button>
          </Stack>
          <Button
            sx={{ mt: 2 }}
            variant="outlined"
            onClick={() => {
              void logout().then(() => navigate("/auth")).catch((e: Error) => setError(e.message));
            }}
          >
            Выйти
          </Button>
        </CardContent>
      </Card>
    </Stack>
  );
}