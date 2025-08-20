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
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "/login";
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
            Job Portal
          </Typography>

          <Button color="inherit" startIcon={<HomeIcon />} href="/">
            Home
          </Button>
          {token && (
            <Button color="inherit" startIcon={<AddCircleIcon />} href="/create">
              Add Job
            </Button>
          )}
          <Button color="inherit" startIcon={<ContactMailIcon />} href="https://telusko.com/" target="_blank">
            Contact Us
          </Button>

          {!token ? (
            <>
              <Button color="inherit" startIcon={<LoginIcon />} href="/login">
                Login
              </Button>
              <Button color="inherit" startIcon={<PersonAddIcon />} href="/register">
                Register
              </Button>
            </>
          ) : (
            <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
