import React, { useEffect, useState } from "react";
import { Typography, TextField, Button, Paper, Box, Chip } from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const initial = { postId: "", postProfile: "", reqExperience: 0, postTechStack: [], postDesc: "" };

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [currId] = useState(location.state.id);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token) {
      alert("You are not logged in");
      navigate("/login");
      return;
    }
    if (role !== "ADMIN") {
      alert("Access denied! Only admin can perform this action.");
      navigate("/");
      return;
    }
    axios.get(`http://localhost:8080/jobPost/${currId}`)
      .then((response) => setForm(response.data))
      .catch(console.error);
  }, [currId, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put("http://localhost:8080/jobPost", form)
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
        Edit Job Post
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
            Save Changes
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Edit;
