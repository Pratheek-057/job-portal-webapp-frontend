import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, Typography, Button, Box, TextField } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ViewJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ applicantName: "", applicantEmail: "", coverLetter: "" });
  const [resumeFile, setResumeFile] = useState(null);

  const role = localStorage.getItem("role");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You are not logged in");
      navigate("/login");
      return;
    }
    axios.get(`http://localhost:8080/jobPost/${id}`)
      .then((res) => setJob(res.data))
      .catch(console.error);
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("postId", id);
    formData.append("applicantName", form.applicantName);
    formData.append("applicantEmail", form.applicantEmail);
    formData.append("coverLetter", form.coverLetter);
    if (resumeFile) {
      formData.append("resume", resumeFile);
    }

    axios.post("http://localhost:8080/apply", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(() => {
        alert("Application submitted successfully!");
        setShowForm(false);
      })
      .catch(console.error);
  };

  if (!job) return <Typography align="center">Loading...</Typography>;

  return (
    <Box sx={{ padding: "2%" }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")}>
        Back to Jobs
      </Button>
      <Card sx={{ maxWidth: 600, margin: "2% auto", padding: "2%", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {job.postProfile}
          </Typography>
          <Typography variant="body1" sx={{ marginTop: 1 }}>
            <strong>Description:</strong> {job.postDesc}
          </Typography>
          <Typography variant="body1" sx={{ marginTop: 1 }}>
            <strong>Experience Required:</strong> {job.reqExperience} years
          </Typography>
          <Typography variant="body1" sx={{ marginTop: 1 }}>
            <strong>Skills:</strong> {Array.isArray(job.postTechStack) ? job.postTechStack.join(", ") : ""}
          </Typography>

          {/* 👇 Hide Apply button for Admins */}
          {role === "USER" && (
            <Button
              variant="contained"
              color="primary"
              sx={{ marginTop: 2 }}
              onClick={() => setShowForm(true)}
            >
              Apply for this Job
            </Button>
          )}
        </CardContent>
      </Card>

      {showForm && (
        <Card sx={{ maxWidth: 600, margin: "2% auto", padding: "2%", boxShadow: 3 }}>
          <Typography variant="h6">Application Form</Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              fullWidth
              sx={{ marginTop: 2 }}
              value={form.applicantName}
              onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
              required
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              sx={{ marginTop: 2 }}
              value={form.applicantEmail}
              onChange={(e) => setForm({ ...form, applicantEmail: e.target.value })}
              required
            />
            <TextField
              label="Cover Letter"
              fullWidth
              multiline
              rows={4}
              sx={{ marginTop: 2 }}
              value={form.coverLetter}
              onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
            />
            <Button
              variant="outlined"
              component="label"
              sx={{ marginTop: 2 }}
            >
              Upload Resume
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                hidden
                onChange={(e) => setResumeFile(e.target.files[0])}
              />
            </Button>
            {resumeFile && (
              <Typography sx={{ marginTop: 1, fontStyle: "italic" }}>
                Selected: {resumeFile.name}
              </Typography>
            )}
            <Button
              type="submit"
              variant="contained"
              color="success"
              sx={{ marginTop: 2 }}
            >
              Submit Application
            </Button>
          </form>
        </Card>
      )}
    </Box>
  );
};

export default ViewJob;
