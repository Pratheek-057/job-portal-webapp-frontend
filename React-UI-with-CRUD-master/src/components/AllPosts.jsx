import React, { useEffect, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  CardActions
} from "@mui/material";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Search = () => {
  const [query, setQuery] = useState("");
  const [post, setPost] = useState([]);
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate("/edit", { state: { id } });
  };

  const handleView = (id) => {
    navigate(`/view/${id}`);
  };

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await axios.get(`http://localhost:8080/jobPosts/keyword/${query}`);
      setPost(response.data);
    };
    const fetchInitialPosts = async () => {
      const response = await axios.get(`http://localhost:8080/jobPosts`);
      setPost(response.data);
    };
    fetchInitialPosts();
    if (query.length === 0) fetchInitialPosts();
    if (query.length > 2) fetchPosts();
  }, [query]);

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to delete a job.");
      navigate("/login");
      return;
    }

    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await axios.delete(`http://localhost:8080/jobPost/${id}`);
        setPost(post.filter((p) => p.postId !== id));
        alert("Job deleted successfully!");
      } catch (error) {
        console.error("Error deleting job", error);
        alert("Error deleting job. Please try again.");
      }
    }
  };

  return (
    <Grid container spacing={2} sx={{ padding: "2%" }}>
      <Grid item xs={12}>
        <Box>
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            placeholder="Search..."
            variant="outlined"
            sx={{
              width: "75%",
              backgroundColor: "white",
              borderRadius: 2,
              boxShadow: 1,
            }}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Box>
      </Grid>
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
              <strong>Skills:</strong> {p.postTechStack.join(", ")}
            </Typography>
            <CardActions>
              <Tooltip title="View Details">
                <IconButton color="info" onClick={() => handleView(p.postId)}>
                  <VisibilityIcon />
                </IconButton>
              </Tooltip>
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
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Search;
