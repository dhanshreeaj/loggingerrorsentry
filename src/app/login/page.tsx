"use client";

import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as Sentry from "@sentry/nextjs";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSubmit = async () => {
    try {
      const response = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });
      setMessage(response.data.message || "Login successfully");
      setOpen(true);
      setTimeout(() => {
        router.push("/home");
      }, 1500);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Error occurred");
      setOpen(true);
      Sentry.captureException(err);
      Sentry.captureMessage("Sentry error capture on Login page");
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
              Login
            </Typography>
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
              sx={{
                mt: 2,
                bgcolor: "black",
              }}
              fullWidth
              variant="contained"
              onClick={handleSubmit}
            >
              Login
            </Button>
            <br />
            <Typography variant="h6" fontSize={15} py={1}>
              Don&apos;t have an account?
              <Link
                href="/register"
                style={{ textDecoration: "none", color: "black" }}
              >
                Register
              </Link>
            </Typography>
          </Paper>
        </Container>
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
      </Box>
    </>
  );
}
