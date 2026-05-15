'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Box,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
} from '@mui/material'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
  }

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100%',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Left Side - Form */}
      <Box
        sx={{
          flex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: { xs: '30px 20px', sm: '40px 30px', md: '20px 10px' },
          backgroundColor: '#FCFAF7',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: '540px',
          }}
        >
          {/* Logo */}
          <Typography
            sx={{
              fontSize: { xs: '16px', sm: '20px', md: '24px' },
              fontWeight: 500,
              letterSpacing: '4px',
              color: '#000000',
              marginBottom: { xs: '40px', md: '40px' },
            //   fontFamily: "'Playfair Display', serif",
            }}
          >
            LAMORE
          </Typography>

          {/* Heading */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '28px', sm: '36px', md: '40px' },
              fontWeight: 400,
              textAlign: 'center',
              letterSpacing: { xs: '2px', sm: '4px', md: '2px' },
              color: '#000000',
              marginBottom: { xs: '16px', md: '24px' },
              lineHeight: 1.2,
            }}
          >
            WELCOME BACK!
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontSize: { xs: '14px', md: '15px' },
              color: '#666666',
              lineHeight: 1.6,
              textAlign: 'center',
              marginBottom: { xs: '32px', md: '48px' },
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.5px',
               }}
          >
            Please enter your details to sign in
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column' }}>
            {/* Email Input */}
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#868282',
                marginBottom: '12px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              EMAIL
            </Typography>
            <TextField
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              margin="none"
              sx={{
                marginBottom: { xs: '24px', md: '28px' },
                '& .MuiOutlinedInput-root': {
                  padding: '15px',
                  borderRadius: '0',
                  backgroundColor: 'transparent',
                  '& fieldset': {
                    borderColor: '#d0d0d0',
                  },
                  '&:hover fieldset': {
                    borderColor: '#d0d0d0',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#b7adad',
                  },
                },
                '& .MuiOutlinedInput-input': {
                  padding: '0px',
                  fontSize: '14px',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.2em',
                  color: '#000000',
                  '&::placeholder': {
                    color: '#999999',
                    opacity: 1,
                  },
                },
              }}
            />

            {/* Password Input */}
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#868282',
                marginBottom: '12px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              PASSWORD
            </Typography>
            <TextField
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              margin="none"
              sx={{
                marginBottom: { xs: '24px', md: '28px' },
                '& .MuiOutlinedInput-root': {
                  padding: '15px',
                  borderRadius: '0',
                  backgroundColor: 'transparent',
                  '& fieldset': {
                    borderColor: '#d0d0d0',
                  },
                  '&:hover fieldset': {
                    borderColor: '#d0d0d0',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#b7adad',
                  },
                },
                '& .MuiOutlinedInput-input': {
                  padding: '0px',
                  fontSize: '14px',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.2em',
                  color: '#000000',
                  '&::placeholder': {
                    color: '#999999',
                    opacity: 1,
                  },
                },
              }}
            />

            {/* Remember Me & Forgot Password */}
            <Box
              sx={{
                display: { xs: 'flex', sm: 'flex' },
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
                // gap: { xs: '16px', sm: '0px' },
                marginBottom: { xs: '24px', md: '30px' },
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{
                      color: '#b5aaaa',
                      '&.Mui-checked': {
                        color: '#000000',
                      },
                      padding: '0px',
                      marginRight: '10px',
                    }}
                  />
                }
                label="REMEMBER ME"
                sx={{
                  fontSize: { xs: '11px', md: '12px' },
                  fontWeight: 600,
                  letterSpacing: '1.5px',
                  fontFamily: 'Inter, sans-serif',
                  color: '#868282',
                  textTransform: 'uppercase',
                  '& .MuiTypography-root': {
                    fontSize: 'inherit',
                    fontWeight: 'inherit',
                    letterSpacing: 'inherit',
                    textTransform: 'inherit',
                    fontFamily: 'inherit',
                  },
                }}
              />
              <Link href="/auth/forgot-password" style={{ textDecoration: 'none' }}>
                <Typography
                  sx={{
                    fontSize: { xs: '11px', md: '12px' },
                    fontWeight: 600,
                    letterSpacing: '1.5px',
                    fontFamily: 'Inter, sans-serif',
                    color: '#868282',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'color 0.3s ease',
                    '&:hover': {
                      color: '#666666',
                    },
                  }}
                >
                  FORGOT PASSWORD?
                </Typography>
              </Link>
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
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
              Login 
            </Button>
          </Box>

          {/* Sign Up Link */}
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '1.5px',
              fontFamily: 'Inter, sans-serif',
              color: '#666666',
              marginTop: { xs: '24px', md: '32px' },
            }}
          >
            Don't Have an account ?{' '}
            <Link href="/auth/register" style={{ textDecoration: 'none' }}>
              <Typography
                component="span"
                sx={{
                  color: '#000000',
                  fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  letterSpacing: '1.5px',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    color: '#666666',
                  },
                }}
              >
                Sign Up
              </Typography>
            </Link>
          </Typography>
        </Box>
      </Box>

      {/* Right Side - Image */}
      <Box
        sx={{
          flex: 1,
          height: '100%',
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: '#f5f1ed',
        }}
      >
        <Box
          component="img"
          src="/images/hero-images/hero1.jpg"
          alt="Fashion Model"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>
    </Box>
  )
}
