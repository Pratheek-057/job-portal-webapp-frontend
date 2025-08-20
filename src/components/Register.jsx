import React, { useState } from "react";
import { TextField, Button, Paper, Typography, MenuItem } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({ username: "", password: "", role: "USER" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/register", form);
      // Optionally store role right away if you want to keep it for this session
      localStorage.setItem("role", form.role);
      localStorage.setItem("username", form.username);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Error: " + (err.response?.data || err.message));
    }
  };

  return (
    <Paper sx={{ padding: "2%", width: "50%", margin: "2% auto" }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: "bold" }}>Register</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          fullWidth
          required
          sx={{ marginTop: 2 }}
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          required
          sx={{ marginTop: 2 }}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <TextField
          select
          label="Role"
          fullWidth
          sx={{ marginTop: 2 }}
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <MenuItem value="USER">User</MenuItem>
          <MenuItem value="ADMIN">Admin</MenuItem>
        </TextField>
        <Button type="submit" variant="contained" fullWidth sx={{ marginTop: 3 }}>
          Register
        </Button>
      </form>
    </Paper>
  );
};

export default Register;
