import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Chip
} from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from "react-router-dom";

const initial = { postId: "", postProfile: "", reqExperience: 0, postTechStack: [], postDesc: "" };

const Create = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token) {
      alert("You are not logged in");
      navigate("/login");
    } else if (role !== "ADMIN") {
      alert("Access denied! Only admin can perform this action.");
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = localStorage.getItem("username"); // logged-in admin
    const jobData = { ...form, createdBy: username }; // attach createdBy

    axios.post("http://localhost:8080/jobPost", jobData)
      .then(() => navigate('/'))
      .catch(console.error);
  };

  const addSkill = () => {
    if (skillInput.trim() !== "" && !form.postTechStack.includes(skillInput)) {
      setForm({ ...form, postTechStack: [...form.postTechStack, skillInput.trim()] });
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => {
    setForm({ ...form, postTechStack: form.postTechStack.filter(s => s !== skill) });
  };

  return (
    <Paper sx={{ padding: "2%" }} elevation={3}>
      <Typography align="center" variant="h5" sx={{ fontWeight: "bold" }}>
        Create New Job Post
      </Typography>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <TextField
            type="number"
            sx={{ width: "50%", margin: "1%" }}
            onChange={(e) => setForm({ ...form, postId: e.target.value })}
            label="Post ID"
            value={form.postId}
          />
          <TextField
            sx={{ width: "50%", margin: "1%" }}
            required
            onChange={(e) => setForm({ ...form, postProfile: e.target.value })}
            label="Job Profile"
            value={form.postProfile}
          />
          <TextField
            type="number"
            sx={{ width: "50%", margin: "1%" }}
            required
            onChange={(e) => setForm({ ...form, reqExperience: e.target.value })}
            label="Years of Experience"
            value={form.reqExperience}
          />
          <TextField
            sx={{ width: "50%", margin: "1%" }}
            required
            multiline
            rows={4}
            onChange={(e) => setForm({ ...form, postDesc: e.target.value })}
            label="Job Description"
            value={form.postDesc}
          />

          {/* Skill Input */}
          <Box sx={{ display: "flex", alignItems: "center", width: "50%", marginTop: 2 }}>
            <TextField
              label="Add Skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              fullWidth
            />
            <Button variant="contained" color="primary" onClick={addSkill} sx={{ marginLeft: 1 }}>
              <AddIcon />
            </Button>
          </Box>

          {/* Skill Chips */}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, marginTop: 2 }}>
            {form.postTechStack.map((skill, index) => (
              <Chip
                key={index}
                label={skill}
                onDelete={() => removeSkill(skill)}
                color="primary"
              />
            ))}
          </Box>

          <Button
            sx={{ width: "50%", margin: "2% auto" }}
            variant="contained"
            type="submit"
            startIcon={<SaveIcon />}
          >
            Submit
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Create;
