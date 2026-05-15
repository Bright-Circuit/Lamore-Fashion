'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
} from '@mui/material';

export default function AboutPage() {
  return (
    <Box>

      {/* HERO */}
      <Box
        sx={{
          bgcolor: '#F6F4F0',
          color: '#000',
          py: { xs: 10, md: 16 },
          textAlign: 'center',
          // minHeight: { xs: '300px', md: '400px' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography 
          sx={{ 
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
            fontWeight: 400,
            letterSpacing: '0.1em',
            color: '#000',
          }}
        >
          ABOUT US
        </Typography>
      </Box>

      {/* ABOUT SECTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems="center"
        >
          {/* LEFT SIDE - IMAGES */}
          <Grid item xs={12} md={6} sx={{ position: 'relative',  }}>
            {/* Larger background image */}
            <Box
              component="img"
              src="/images/about/about-image.png"
              alt="About Us Image"
              sx={{
                bottom: { xs: 0, md: 20 },
                right: { xs: 0, md: 0 },
                width: { xs: '75%', md: '100%' },
                objectFit: 'cover',
                zIndex: 1,
              }}
            />
          </Grid>

          {/* RIGHT SIDE - CONTENT */}
          <Grid item xs={12} md={6}>
            {/* Label */}
            <Typography
              sx={{
                color: '#C99A6F',
                fontSize: '1rem',
                fontWeight: 600,
                letterSpacing: '0.5em',
                mb: 2,
              }}
            >
              ABOUT US
            </Typography>

            {/* Main Heading */}
            <Typography
              sx={{
                fontSize: { xs: '2rem', sm: '2.5rem', md: '5rem' },
                fontWeight: 400,
                lineHeight: 1.3,
                letterSpacing: '0.05em',
                mb: 3,
                color: '#000',
              }}
            >
              THE ART OF FASHION
            </Typography>

            {/* Description */}
            <Typography
              sx={{
                fontSize: { xs: '0.95rem', md: '1 rem' },
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.05em',
                color: '#666',
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
              pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit anim id est laborum.
            </Typography>

            {/* Button */}
            <Button
              sx={{
                bgcolor: '#000',
                color: '#fff',
                px: { xs: 3, md: 4 },
                py: 1.5,
                fontSize: '0.8rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                letterSpacing: '0.5em',
                textTransform: 'uppercase',
                borderRadius: 0,
                '&:hover': {
                  bgcolor: '#333',
                },
              }}
            >
              Explore More
            </Button>
          </Grid>
        </Grid>
      </Container>

      {/* TAGLINE SECTION */}
      <Box
        sx={{
          bgcolor: '#F6F4F0',
          py: { xs: 8, md: 12 },
          px: { xs: 2, md: 4 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.3rem' },
              fontWeight: 400,
              lineHeight: { xs: 1.5, md: 1.7 },
              color: '#000',
              letterSpacing: '0.02em',
            }}
          >
            WHERE EVERYDAY LUXURY MEETS WANDERLUST. DISCOVER FREEDOM IN EVERY STITCH. EXPLORE PREMIUM FASHION DESIGNED UNLEASH YOUR INNER EXPLORER
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
