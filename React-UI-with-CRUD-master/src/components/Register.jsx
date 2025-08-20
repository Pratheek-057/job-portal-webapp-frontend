import React, { useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/register", form)
      .then(() => {
        alert("Registration successful!");
        window.location.href = "/login";
      })
      .catch(() => alert("Error registering"));
  };

  return (
    <Paper sx={{ padding: "2%", maxWidth: 400, margin: "5% auto" }}>
      <Typography variant="h5" align="center">Register</Typography>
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
          Register
        </Button>
      </form>
    </Paper>
  );
}
