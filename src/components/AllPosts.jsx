import React, { useEffect, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import GroupIcon from '@mui/icons-material/Group';
import {
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  CardActions,
  Slider,
  Button
} from "@mui/material";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Search = () => {
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState(0);
  const [post, setPost] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  const alertNotLogged = () => alert("You are not logged in");

  const handleEdit = (id) => {
    if (!token) return alertNotLogged();
    if (role !== "ADMIN") return alert("Access denied! Only admin can perform this action.");
    navigate("/edit", { state: { id } });
  };

  const handleView = (id) => {
    if (!token) return alertNotLogged();
    navigate(`/view/${id}`);
  };

  const handleDelete = async (id) => {
    if (!token) return alertNotLogged();
    if (role !== "ADMIN") return alert("Access denied! Only admin can perform this action.");
    await axios.delete(`http://localhost:8080/jobPost/${id}`);
    setPost(post.filter((p) => p.postId !== id));
  };

  // 👉 filter logic
  const applyFilters = (jobs) => {
    let filtered = jobs;
    if (query.trim()) {
      filtered = filtered.filter(p =>
        p.postProfile.toLowerCase().includes(query.toLowerCase()) ||
        p.postDesc.toLowerCase().includes(query.toLowerCase())
      );
    }
    if (experience > 0) {
      filtered = filtered.filter(p => p.reqExperience >= experience);
    }
    if (skills.length > 0) {
      filtered = filtered.filter(p =>
        Array.isArray(p.postTechStack) &&
        skills.every(s => p.postTechStack.map(st => st.toLowerCase()).includes(s.toLowerCase()))
      );
    }
    setPost(filtered);
  };

  useEffect(() => {
    const fetchInitialPosts = async () => {
      let response;
      if (role === "ADMIN") {
        response = await axios.get(`http://localhost:8080/jobPosts/admin/${username}`);
      } else {
        response = await axios.get(`http://localhost:8080/jobPosts`);
      }
      setPost(response.data);
    };
    fetchInitialPosts();
  }, [role, username]);

  // Re-filter when query/exp/skills change
  useEffect(() => {
    const fetchPosts = async () => {
      let response;
      if (role === "ADMIN") {
        response = await axios.get(`http://localhost:8080/jobPosts/admin/${username}`);
      } else {
        response = await axios.get(`http://localhost:8080/jobPosts`);
      }
      applyFilters(response.data);
    };
    fetchPosts();
  }, [query, experience, skills, role, username]);

  const handleAddSkill = () => {
    if (skill.trim() && !skills.includes(skill.trim())) {
      setSkills([...skills, skill.trim()]);
      setSkill("");
    }
  };

  return (
    <Grid container spacing={2} sx={{ padding: "2%" }}>
      <Grid item xs={12}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          {/* 🔍 Search */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            placeholder="Search (title/desc)"
            variant="outlined"
            sx={{
              width: "30%",
              backgroundColor: "white",
              borderRadius: 2,
              boxShadow: 1,
            }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {/* 🎚 Experience slider */}
          <Box sx={{ width: 200 }}>
            <Typography variant="body2">Experience (years)</Typography>
            <Slider
              value={experience}
              min={0}
              max={10}
              step={1}
              valueLabelDisplay="auto"
              onChange={(e, val) => setExperience(val)}
            />
          </Box>

          {/* 🏷 Skill filter */}
          <TextField
            label="Skill"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            sx={{ width: 150 }}
          />
          <Button variant="contained" onClick={handleAddSkill}>Add Skill</Button>

          {/* Show added skills */}
          {skills.map((s, i) => (
            <Button key={i} size="small" variant="outlined" sx={{ ml: 1 }}>
              {s}
            </Button>
          ))}
        </Box>
      </Grid>

      {/* Jobs list */}
      {post.map((p) => (
        <Grid key={p.postId} item xs={12} md={6} lg={4}>
          <Card sx={{ padding: "3%", backgroundColor: "#f0f8ff", borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", fontFamily: "sans-serif" }}>
              {p.postProfile}
            </Typography>
            <Typography sx={{ color: "#585858", marginTop: "2%", fontFamily: "cursive" }}>
              {p.postDesc}
            </Typography>
            <Typography sx={{ fontFamily: "serif", marginTop: 1 }}>
              <strong>Experience:</strong> {p.reqExperience} years
            </Typography>
            <Typography sx={{ fontFamily: "serif" }}>
              <strong>Skills:</strong> {Array.isArray(p.postTechStack) ? p.postTechStack.join(", ") : ""}
            </Typography>
            <CardActions>
              <Tooltip title="View Details">
                <IconButton color="info" onClick={() => handleView(p.postId)}>
                  <VisibilityIcon />
                </IconButton>
              </Tooltip>

              {token && role === "ADMIN" && (
                <>
                  <Tooltip title="Edit Job">
                    <IconButton color="primary" onClick={() => handleEdit(p.postId)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Job">
                    <IconButton color="error" onClick={() => handleDelete(p.postId)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="View Applicants">
                    <IconButton color="secondary" onClick={() => navigate(`/applicants/${p.postId}`)}>
                      <GroupIcon />
                    </IconButton>
                  </Tooltip>
                </>
              )}
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Search;
