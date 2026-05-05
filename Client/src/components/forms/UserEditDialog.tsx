import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, Switch, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { UserResponse } from "../../types/api";
import { ROLES } from "../../types/constants";

type Props = {
  user: UserResponse | null;
  open: boolean;
  onClose: () => void;
  onSave: (payload: {
    firstName: string;
    lastName: string;
    phone?: string;
    role: "USER" | "ADMIN";
    enabled: boolean;
  }) => Promise<void>;
};

export default function UserEditDialog({ user, open, onClose, onSave }: Props) {
  const [loading, setLoading] = useState(false);
  if (!user) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Редактировать пользователя</DialogTitle>
      <Stack
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          setLoading(true);
          void onSave({
            firstName: String(fd.get("firstName") ?? ""),
            lastName: String(fd.get("lastName") ?? ""),
            phone: String(fd.get("phone") ?? ""),
            role: String(fd.get("role")) as "USER" | "ADMIN",
            enabled: fd.get("enabled") === "on"
          }).finally(() => setLoading(false));
        }}
      >
        <DialogContent>
          <Stack spacing={2}>
            <TextField label="Email" value={user.email} disabled fullWidth />
            <TextField name="firstName" label="Имя" defaultValue={user.firstName} fullWidth required />
            <TextField name="lastName" label="Фамилия" defaultValue={user.lastName} fullWidth required />
            <TextField name="phone" label="Телефон" defaultValue={user.phone ?? ""} fullWidth />
            <TextField name="role" label="Роль" defaultValue={user.role} fullWidth select>
              {ROLES.map((role) => <MenuItem key={role} value={role}>{role}</MenuItem>)}
            </TextField>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Switch name="enabled" defaultChecked={user.enabled} />
              <Typography>Активен</Typography>
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Отмена</Button>
          <Button disabled={loading} variant="contained" type="submit">Сохранить</Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
