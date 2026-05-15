"use client";

import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function Footer() {
  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "/about" },
    { label: "SHOP", href: "/shop" },
    { label: "CONTACT", href: "/contact" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#1A1A1A",
        color: "#ffffff",
        py: 8,
      }}
    >
      <Container maxWidth="xl">
        {/* Logo */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                fontSize: { xs: "2rem", md: "2.5rem" },
                fontWeight: 400,
                letterSpacing: "0.2em",
                color: "#ffffff",
                cursor: "pointer",
                transition: "opacity 0.3s ease",
                "&:hover": {
                  opacity: 0.7,
                },
              }}
            >
              LAMORE
            </Typography>
          </Link>
        </Box>

        {/* Navigation Links */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: { xs: 2, md: 4 },
            mb: 4,
            flexWrap: "wrap",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ textDecoration: "none" }}
            >
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 500,
                  letterSpacing: "0.5em",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "opacity 0.3s ease",
                  "&:hover": {
                    opacity: 0.7,
                  },
                }}
              >
                {link.label}
              </Typography>
            </Link>
          ))}
        </Box>

        {/* Social Media Icons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mb: 4,
          }}
        >
          <IconButton
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#ffffff",
              bgcolor: "#343232",
              borderRadius: "50%",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#ffffff",
                color: "#1a1a1a",
              },
            }}
          >
            <FacebookIcon sx={{ fontSize: "1.2rem" }} />
          </IconButton>
          <IconButton
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#ffffff",
              bgcolor: "#343232",
              borderRadius: "50%",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#ffffff",
                color: "#1a1a1a",
              },
            }}
          >
            <TwitterIcon sx={{ fontSize: "1.2rem" }} />
          </IconButton>
          <IconButton
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#ffffff",
              bgcolor: "#343232",
              borderRadius: "50%",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#ffffff",
                color: "#1a1a1a",
              },
            }}
          >
            <WhatsAppIcon sx={{ fontSize: "1.2rem" }} />
          </IconButton>
        </Box>

        {/* Divider */}
        <Divider
          sx={{
            bgcolor: "#333333",
            my: 4,
          }}
        />

        {/* Copyright */}
        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              fontSize: "0.7rem",
              fontFamily: "Inter, sans-serif",
              textTransform: "uppercase",
              fontWeight: 400,
              letterSpacing: "0.3em",
              color: "#ffffff8d",
            }}
          >
            COPYRIGHT @ 2026. Allrights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
