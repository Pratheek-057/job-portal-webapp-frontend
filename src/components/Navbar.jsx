import React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
} from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import LoginIcon from '@mui/icons-material/Login';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <Box sx={{ flexGrow: 1, marginBottom: "2rem" }}>
      <AppBar position="sticky" style={{ background: '#1976d2' }}>
        <Toolbar variant="dense">
          <Typography
            variant="h4"
            sx={{
              flexGrow: 1,
              fontFamily: "revert",
              fontWeight: "bold",
              color: "white",
            }}
          >
            Job Portal {username && ` (Welcome, ${username})`}
          </Typography>
          <Button color="inherit" startIcon={<HomeIcon />} href="/" sx={{ marginRight: 1 }}>
            Home
          </Button>

          {token && role === "ADMIN" && (
            <Button color="inherit" startIcon={<AddCircleIcon />} href="/create" sx={{ marginRight: 1 }}>
              Add Job
            </Button>
          )}

          <Button color="inherit" startIcon={<ContactMailIcon />} href="https://telusko.com/" target="_blank">
            Contact Us
          </Button>

          {!token ? (
            <>
              <Button color="inherit" startIcon={<LoginIcon />} href="/login" sx={{ marginLeft: 1 }}>
                Login
              </Button>
              <Button color="inherit" startIcon={<HowToRegIcon />} href="/register" sx={{ marginLeft: 1 }}>
                Register
              </Button>
            </>
          ) : (
            <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ marginLeft: 1 }}>
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Navbar;
