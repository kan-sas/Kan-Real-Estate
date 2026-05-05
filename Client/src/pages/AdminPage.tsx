import { Alert, Button, Card, CardContent, Chip, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { disableUser, fetchAdminListings, fetchUsers, moderateListing, updateUser } from "../api/admin";
import UserEditDialog from "../components/forms/UserEditDialog";
import { useAuth } from "../hooks/useAuth";
import { ListingResponse, UserResponse } from "../types/api";

export default function AdminPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [listings, setListings] = useState<ListingResponse[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserResponse | null>(null);
  const [moderationReason, setModerationReason] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  async function load() {
    if (!token) return;
    const [u, l] = await Promise.all([fetchUsers(token), fetchAdminListings(token)]);
    setUsers(u.content);
    setListings(l.content);
  }

  useEffect(() => {
    void load().catch((e: Error) => setError(e.message));
  }, [token]);

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}
      <Typography variant="h5">Админ-панель</Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Пользователи</Typography>
          <Stack spacing={1.5}>
            {users.map((u) => (
              <Stack key={u.id} direction="row" alignItems="center" justifyContent="space-between">
                <Stack>
                  <Typography>{u.email}</Typography>
                  <Typography variant="body2" color="text.secondary">{u.firstName} {u.lastName} | {u.role}</Typography>
                </Stack>
                <Stack direction="row" spacing={1}>
                  <Button variant="outlined" onClick={() => setSelectedUser(u)}>Редактировать</Button>
                  {u.enabled && (
                    <Button
                      color="error"
                      onClick={() => void disableUser(token!, u.id).then(load).catch((e: Error) => setError(e.message))}
                    >
                      Disable
                    </Button>
                  )}
                </Stack>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Модерация объявлений</Typography>
          <Stack spacing={1.5}>
            {listings.map((l) => (
              <Stack key={l.id} spacing={1.2} sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography>{l.title}</Typography>
                  <Chip label={l.status} />
                </Stack>
                <TextField
                  label="Причина"
                  value={moderationReason[l.id] ?? ""}
                  onChange={(e) => setModerationReason((p) => ({ ...p, [l.id]: e.target.value }))}
                />
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    onClick={() =>
                      void moderateListing(token!, l.id, "APPROVED", moderationReason[l.id] ?? "")
                        .then(load)
                        .catch((e: Error) => setError(e.message))
                    }
                  >
                    Approve
                  </Button>
                  <Button
                    color="error"
                    variant="contained"
                    onClick={() =>
                      void moderateListing(token!, l.id, "REJECTED", moderationReason[l.id] ?? "")
                        .then(load)
                        .catch((e: Error) => setError(e.message))
                    }
                  >
                    Reject
                  </Button>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <UserEditDialog
        user={selectedUser}
        open={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        onSave={(payload) =>
          updateUser(token!, selectedUser!.id, payload)
            .then(() => load())
            .then(() => setSelectedUser(null))
            .catch((e: Error) => setError(e.message))
        }
      />
    </Stack>
  );
}
