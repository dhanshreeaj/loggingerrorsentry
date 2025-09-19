"use client";

import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";

export default function Login() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <Container maxWidth="xs">
          <Typography variant="h5" color="black" fontWeight="bold">
            Welcome to Home Page
          </Typography>

          <br />
          <Button
            sx={{ bgcolor: "black", color: "white" }}
            onClick={() => {
              throw new Error("Button not work ");
            }}
          >
            Click To get Error on Sentry
          </Button>
        </Container>
      </Box>
    </>
  );
}
