import { AccountCircle, AddHome, AdminPanelSettings, Home, Login, Logout, Villa } from "@mui/icons-material";
import { AppBar, Box, Button, Container, Stack, Toolbar, Typography } from "@mui/material";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../api/client";
import { useAuth } from "../../hooks/useAuth";

function NavButton({ to, label, icon }: { to: string; label: string; icon: React.ReactNode }) {
  return (
    <Button
      component={NavLink}
      to={to}
      color="inherit"
      startIcon={icon}
      sx={{
        "&.active": { bgcolor: "rgba(255,255,255,0.14)" }
      }}
    >
      {label}
    </Button>
  );
}

export default function AppLayout() {
  const { tokenData, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6fb" }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1, flexWrap: "wrap" }}>
          <Typography variant="h6" sx={{ mr: 1 }}>Kan Real Estate</Typography>
          <NavButton to="/" label="Главная" icon={<Home />} />
          {tokenData && <NavButton to="/my-listings" label="Мои объявления" icon={<Villa />} />}
          {tokenData && <NavButton to="/create-listing" label="Создать" icon={<AddHome />} />}
          {tokenData && <NavButton to="/profile" label="Профиль" icon={<AccountCircle />} />}
          {isAdmin && <NavButton to="/admin" label="Админ" icon={<AdminPanelSettings />} />}
          {!tokenData && <NavButton to="/auth" label="Вход" icon={<Login />} />}
          {tokenData && (
            <Button
              color="inherit"
              startIcon={<Logout />}
              onClick={() => {
                void logout().then(() => navigate("/auth"));
              }}
            >
              Выход
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3 }}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <Typography variant="h4">Панель недвижимости</Typography>
          <Typography variant="body2" color="text.secondary">Backend API: {API_BASE_URL}</Typography>
        </Stack>
        <Outlet />
      </Container>
    </Box>
  );
}
