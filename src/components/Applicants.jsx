import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Box
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const Applicants = () => {
  const { id } = useParams(); // job postId
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You are not logged in");
      navigate("/login");
      return;
    }
    if (role !== "ADMIN") {
      alert("Access denied! Only admin can view applicants.");
      navigate("/");
      return;
    }

    const username = localStorage.getItem("username");
    axios.get(`http://localhost:8080/admin/applications/${username}/${id}`)
      .then(res => setApplications(res.data))
      .catch(console.error);

  }, [id, navigate]);

  return (
    <Box sx={{ padding: "2%" }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")}>
        Back to Jobs
      </Button>
      <Card sx={{ maxWidth: 700, margin: "2% auto", padding: "2%", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: 2 }}>
            Applicants for Job #{id}
          </Typography>
          {applications.length === 0 ? (
            <Typography>No applicants yet.</Typography>
          ) : (
            <List>
              {applications.map((app) => (
                <ListItem key={app.id} sx={{ borderBottom: "1px solid #ccc" }}>
                  <ListItemText
                    primary={`${app.applicantName} (${app.applicantEmail})`}
                    secondary={
                      <>
                        <Typography variant="body2">
                          Cover Letter: {app.coverLetter || "N/A"}
                        </Typography>
                        <Typography variant="body2" sx={{ fontStyle: "italic" }}>
                          Resume:{" "}
                          {app.resumePath ? (
                            <a
                              href={`http://localhost:8080/resume/${app.id}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Download
                            </a>
                          ) : (
                            "Not uploaded"
                          )}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Applicants;
