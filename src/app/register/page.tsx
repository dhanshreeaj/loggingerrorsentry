"use client";

import {
  Alert,
  Box,
  Button,
  Container,
  Link,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import axios from "axios";
import * as Sentry from "@sentry/nextjs";
import { useRouter } from "next/navigation";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/register", {
        name,
        email,
        password,
      });
      setMessage(res.data.message || "Register Successfully");
      setOpen(true);
      setTimeout(() => {
        router.push("/home");
      }, 1500);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Error occurred");
      setOpen(true);
      Sentry.captureException(err);
      Sentry.captureMessage("Sentry error capture on Register page");
    }
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "grey",
        }}
      >
        <Container maxWidth="xs">
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: "center",
              bgcolor: "white",
              width: { xs: 350, md: 400 },
            }}
          >
            <Typography variant="h5" color="black" fontWeight="bold">
              Register
            </Typography>
            <TextField
              variant="outlined"
              label="Full Name"
              fullWidth
              margin="normal"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              variant="outlined"
              label="Email"
              fullWidth
              margin="normal"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              sx={{ mt: 2, bgcolor: "black" }}
              fullWidth
              variant="contained"
              onClick={handleRegister}
            >
              Register
            </Button>
            <Typography variant="h6" fontSize={15} py={1}>
              Already have an account?{" "}
              <Link
                href="/login"
                style={{ textDecoration: "none", color: "black" }}
              >
                Login
              </Link>
            </Typography>
          </Paper>
        </Container>
      </Box>
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity={message.includes("success") ? "success" : "error"}
          onClose={() => setOpen(false)}
        >
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}
