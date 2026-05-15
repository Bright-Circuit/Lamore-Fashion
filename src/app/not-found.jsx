'use client'
import Link from 'next/link'
import { Box, Button, Typography } from '@mui/material'

export default function NotFound() {
  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100%',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Left Side - Error Message */}
      <Box
        sx={{
          flex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          // padding: { xs: '30px 20px', sm: '40px 30px', md: '20px 10px' },
          backgroundColor: '#FCFAF7',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: '650px',
          }}
        >
          {/* Logo */}
          <Typography
            sx={{
              fontSize: { xs: '16px', sm: '20px', md: '32px' },
              fontWeight: 500,
              letterSpacing: '4px',
              textAlign: 'center',
              color: '#000000',
              marginBottom: { xs: '40px', md: '30px' },
            }}
          >
            LAMORE
          </Typography>

          {/* 404 Code */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '80px', sm: '100px', md: '250px' },
              fontWeight: 300,
              textAlign: 'center',
              letterSpacing: { xs: '2px', sm: '4px', md: '2px' },
              color: '#000000',
              marginBottom: { xs: '16px', md: '60px' },
              lineHeight: 1,
            }}
          >
            404
          </Typography>

          {/* Heading */}
          <Typography
            sx={{
              fontSize: { xs: '24px', sm: '32px', md: '36px' },
              fontWeight: 400,
              textAlign: 'center',
              letterSpacing: { xs: '1px', sm: '2px', md: '2px' },
              color: '#000000',
              marginBottom: { xs: '16px', md: '24px' },
              lineHeight: 1.2,
            }}
          >
            PAGE NOT FOUND
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontSize: { xs: '14px', md: '15px' },
              color: '#666666',
              lineHeight: 1.6,
              textAlign: 'center',
              marginBottom: { xs: '48px', md: '56px' },
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.5px',
            }}
          >
            Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </Typography>

          {/* Action Buttons */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: '16px', md: '20px' },
              justifyContent: 'center',
            }}
          >
            <Link href="/" style={{ textDecoration: 'none', flex: 1, minWidth: 0 }}>
              <Button
                fullWidth
                sx={{
                  padding: '14px 32px',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  borderRadius: '0',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.5em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#333333',
                  },
                }}
              >
                Go Home
              </Button>
            </Link>

            <Link href="/shop" style={{ textDecoration: 'none', flex: 1, minWidth: 0 }}>
              <Button
                fullWidth
                sx={{
                  padding: '14px 15px',
                  backgroundColor: 'transparent',
                  color: '#000000',
                  borderRadius: '0',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.5em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                  border: '1px solid #d0d0d0',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    borderColor: '#b7adad',
                  },
                }}
              >
                Continue Shopping
              </Button>
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
