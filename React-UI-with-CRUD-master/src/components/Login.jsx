import React, { useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/login", form)
      .then(res => {
        localStorage.setItem("token", res.data);
        alert("Login successful!");
        window.location.href = "/";
      })
      .catch(() => alert("Invalid credentials"));
  };

  return (
    <Paper sx={{ padding: "2%", maxWidth: 400, margin: "5% auto" }}>
      <Typography variant="h5" align="center">Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          fullWidth
          sx={{ marginTop: 2 }}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          sx={{ marginTop: 2 }}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button type="submit" variant="contained" sx={{ marginTop: 2 }} fullWidth>
          Login
        </Button>
      </form>
    </Paper>
  );
}
