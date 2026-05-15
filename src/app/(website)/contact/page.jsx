'use client';

import { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  return (
    <Box>
      {/* HERO */}
      <Box
        sx={{
          bgcolor: '#FFF',
          color: '#000',
          py: { xs: 10, md: 16 },
          textAlign: 'center',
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
          CONTACT US
        </Typography>
      </Box>

      {/* CONTACT SECTION */}
      <Box
        sx={{
          bgcolor: '#F6F4F0',
          py: { xs: 6, md: 10 },
          px: { xs: 2, md: 0 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 6 }}>
            {/* LEFT SIDE - FORM */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  bgcolor: '#fff',
                  p: { xs: 3, md: 4 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '1.5rem', md: '1.8rem' },
                    fontWeight: 400,
                    mb: 3,
                    letterSpacing: '0.05em',
                  }}
                >
                  SEND A MESSAGE
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  {/* Full Name and Email - Two Columns */}
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12} sm={6}>
                      <Typography
                        sx={{
                          fontSize: '0.7rem',
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          color: '#999',
                          mb: 1,
                        }}
                      >
                        FULL NAME
                      </Typography>
                      <TextField
                        fullWidth
                        name="fullName"
                        value={formData.firstName}
                        onChange={handleChange}
                        InputProps={{
                          style: {
                            borderBottom: '1px solid #e0e0e0',
                            paddingBottom: '0px',
                          },
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              border: 'none',
                            },
                          },
                          '& .MuiOutlinedInput-input': {
                            padding: '5px 0',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            letterSpacing: '0.05em',
                            color: '#333',
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography
                        sx={{
                          fontSize: '0.7rem',
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          color: '#999',
                          mb: 1,
                        }}
                      >
                        EMAIL ADDRESS
                      </Typography>
                      <TextField
                        fullWidth
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        InputProps={{
                          style: {
                            borderBottom: '1px solid #e0e0e0',
                            paddingBottom: '0px',
                          },
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              border: 'none',
                            },
                          },
                          '& .MuiOutlinedInput-input': {
                            padding: '5px 0',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            letterSpacing: '0.05em',
                            color: '#333',
                          },
                        }}
                      />
                    </Grid>
                  </Grid>

                  {/* Subject */}
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#999',
                        mb: 1,
                      }}
                    >
                      SUBJECT
                    </Typography>
                    <TextField
                      fullWidth
                      name="subject"
                      InputProps={{
                        style: {
                          borderBottom: '1px solid #e0e0e0',
                          paddingBottom: '8px',
                        },
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            border: 'none',
                          },
                        },
                        '& .MuiOutlinedInput-input': {
                          padding: '5px 0',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          letterSpacing: '0.05em',
                          color: '#333',
                        },
                      }}
                    />
                  </Box>

                  {/* Message */}
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#999',
                        mb: 1,
                      }}
                    >
                      MESSAGE
                    </Typography>
                    <TextField
                      fullWidth
                      name="message"
                      multiline
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      InputProps={{
                        style: {
                          borderBottom: '1px solid #e0e0e0',
                          // paddingBottom: '8px',
                        },
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            border: 'none',
                          },
                        },
                        '& .MuiOutlinedInput-input': {
                          padding: '5px 0',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          letterSpacing: '0.05em',
                          color: '#333',
                        },
                      }}
                    />
                  </Box>

                  {/* Send Button */}
                  <Button
                    type="submit"
                    sx={{
                      bgcolor: '#000',
                      color: '#fff',
                      px: 6,
                      py: 1.5,
                      fontSize: '0.75rem',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      letterSpacing: '0.4em',
                      textTransform: 'uppercase',
                      borderRadius: 0,
                      '&:hover': {
                        bgcolor: '#333',
                      },
                    }}
                  >
                    Send Message
                  </Button>
                </Box>
              </Box>
            </Grid>

            {/* RIGHT SIDE - CONTACT INFO */}
            <Grid item xs={12} md={6}>
              {/* GET IN TOUCH */}
              <Box sx={{ mb: 6 }}>
                <Typography
                  sx={{
                    fontSize: { xs: '1.5rem', md: '1.8rem' },
                    fontWeight: 400,
                    mb: 4,
                    letterSpacing: '0.05em',
                  }}
                >
                  GET IN TOUCH
                </Typography>

                {/* Email */}
                <Box sx={{ display: 'flex', gap: 2, mb: 5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '2%',
                      bgcolor: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <EmailIcon sx={{ fontSize: 20, color: '#C99A6F' }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#999',
                        mb: 0.5,
                      }}
                    >
                      EMAIL
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.9rem',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '0.05em',
                        fontWeight: 400,
                        color: '#000',
                      }}
                    >
                      info@lamore.com
                    </Typography>
                  </Box>
                </Box>

                {/* Phone */}
                <Box sx={{ display: 'flex', gap: 2, mb: 5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '2%',
                      bgcolor: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <PhoneIcon sx={{ fontSize: 20, color: '#C99A6F' }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#999',
                        mb: 0.5,
                      }}
                    >
                      PHONE
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.9rem',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '0.05em',
                        fontWeight: 400,
                        color: '#000',
                      }}
                    >
                      +111 123 456
                    </Typography>
                  </Box>
                </Box>

                {/* Location */}
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '2%',
                      bgcolor: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <LocationOnIcon sx={{ fontSize: 20, color: '#C99A6F' }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#999',
                        mb: 0.5,
                      }}
                    >
                      LOCATION
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.9rem',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '0.05em',
                        fontWeight: 400,
                        color: '#000',
                      }}
                    >
                      No 123, Flower Street, New York
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* FOLLOW US */}
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: '1.5rem', md: '1.8rem' },
                    fontWeight: 400,
                    mb: 3,
                    letterSpacing: '0.05em',
                  }}
                >
                  FOLLOW US
                </Typography>

                <Box sx={{ display: 'flex', gap: 3 }}>
                  <IconButton
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: '2%',
                      bgcolor: '#FFF',
                      color: '#000',
                      '&:hover': {
                        bgcolor: '#f5f5f5',
                      },
                    }}
                  >
                    <FacebookIcon />
                  </IconButton>
                  <IconButton
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: '2%',
                      bgcolor: '#FFF',
                      color: '#000',
                      '&:hover': {
                        bgcolor: '#f5f5f5',
                      },
                    }}
                  >
                    <TwitterIcon />
                  </IconButton>
                  <IconButton
                    href="https://whatsapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: '2%',
                      bgcolor: '#FFF',
                      color: '#000',
                      '&:hover': {
                        bgcolor: '#f5f5f5',
                      },
                    }}
                  >
                    <WhatsAppIcon />
                  </IconButton>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
