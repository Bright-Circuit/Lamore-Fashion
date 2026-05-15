'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Container,
  Badge,
  Drawer,
  Button,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useStore } from '../../store/useStore';

export default function Header() {
  const router = useRouter();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const cart = useStore((state) => state.cart);
  const cartCount = useStore((state) => state.cartCount);
  const updateCartItemQuantity = useStore((state) => state.updateCartItemQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const navLinks = [
    { label: 'HOME', href: '/' },
    { label: 'SHOP', href: '/shop' },
  ];

  const rightNavLinks = [
    { label: 'ABOUT', href: '/about' },
    { label: 'CONTACT', href: '/contact' },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: '#FCFAF7',
          color: '#000',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              py: 2,
            }}
          >
            {/* Left Navigation */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 4,
                flex: 1,
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.87rem',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      letterSpacing: '0.2em',
                      color: '#000',
                      cursor: 'pointer',
                      transition: 'opacity 0.3s ease',
                      '&:hover': {
                        opacity: 0.7,
                      },
                    }}
                  >
                    {link.label}
                  </Typography>
                </Link>
              ))}
            </Box>

            {/* Logo/Brand */}
            <Link href="/" style={{ textDecoration: 'none', display: 'flex' }}>
              <Typography
                sx={{
                  fontSize: { xs: '1.25rem', md: '1.8rem' },
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  color: '#000',
                  cursor: 'pointer',
                  transition: 'opacity 0.3s ease',
                  whiteSpace: 'nowrap',
                  flex: { xs: 1, md: 0 },
                  textAlign: { xs: 'center', md: 'left' },
                  '&:hover': {
                    opacity: 0.7,
                  },
                }}
              >
                LAMORE
              </Typography>
            </Link>

            {/* Right Navigation */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 4,
                flex: 1,
                justifyContent: 'flex-end',
              }}
            >
              {rightNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.87rem',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      letterSpacing: '0.2em',
                      color: '#000',
                      cursor: 'pointer',
                      transition: 'opacity 0.3s ease',
                      '&:hover': {
                        opacity: 0.7,
                      },
                    }}
                  >
                    {link.label}
                  </Typography>
                </Link>
              ))}
            </Box>

            {/* Icons */}
            <Box
              sx={{
                display: 'flex',
                gap: 0,
                alignItems: 'center',
                flex: { xs: 'auto', md: 0 },
              }}
            >
              <IconButton
                onClick={() => router.push('/auth/login')}
                aria-label="User account"
                sx={{
                  color: '#000000ab',
                  padding: '8px',
                  '&:hover': {
                    opacity: 0.7,
                  },
                }}
              >
                <PersonOutlineIcon sx={{ fontSize: '1.4rem' }} />
              </IconButton>
              <IconButton
                onClick={() => setCartDrawerOpen(true)}
                aria-label="Shopping cart"
                sx={{
                  color: '#000000ab',
                  padding: '8px',
                  position: 'relative',
                  '&:hover': {
                    opacity: 0.7,
                  },
                }}
              >
                <Badge
                  badgeContent={cartCount}
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#000',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      fontFamily: 'Inter, sans-serif',
                      height: '22px',
                      minWidth: '22px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  }}
                >
                  <ShoppingBagOutlinedIcon sx={{ fontSize: '1.4rem' }} />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* CART DRAWER */}
      <Drawer
        anchor="right"
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: '400px' },
            bgcolor: '#F6F4F0',
            borderLeft: '1px solid #e0e0e0',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            p: 0,
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 3,
              borderBottom: '1px solid #ddd',
              bgcolor: '#F6F4F0',
            }}
          >
            <Typography
              sx={{
                fontSize: '1.2rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: '#000',
                textTransform: 'uppercase',
              }}
            >
              Shopping Cart
            </Typography>
            <IconButton
              onClick={() => setCartDrawerOpen(false)}
              sx={{ color: '#000' }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Cart Items */}
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              p: 2,
            }}
          >
            {cart.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#999',
                }}
              >
                <Typography>Your cart is empty</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {cart.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      display: 'flex',
                      gap: 2,
                      p: 2,
                      bgcolor: '#fff',
                      borderRadius: '4px',
                    }}
                  >
                    {/* Product Image */}
                    <Box
                      sx={{
                        width: '80px',
                        height: '100px',
                        flexShrink: 0,
                        overflow: 'hidden',
                        borderRadius: '4px',
                        bgcolor: '#e8e8e8',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>

                    {/* Product Details */}
                    <Box
                      sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            color: '#000',
                            textTransform: 'uppercase',
                            mb: 1,
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '0.9rem',
                            fontFamily: 'Inter, sans-serif',
                            letterSpacing: '0.2em',
                            fontWeight: 400,
                            color: '#000',
                          }}
                        >
                          $ {item.price.toFixed(2)}
                        </Typography>
                      </Box>

                      {/* Quantity Controls */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mt: 1,
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateCartItemQuantity(
                              item.id,
                              Math.max(1, (item.quantity || 1) - 1)
                            )
                          }
                          sx={{
                            width: '24px',
                            height: '24px',
                            border: '1px solid #ddd',
                            borderRadius: '2px',
                            '&:hover': { bgcolor: '#f5f5f5' },
                          }}
                        >
                          <RemoveIcon sx={{ fontSize: '14px' }} />
                        </IconButton>
                        <Typography
                          sx={{
                            minWidth: '20px',
                            textAlign: 'center',
                            fontWeight: 400,
                            fontSize: '0.9rem',
                            fontFamily: 'Inter, sans-serif',
                          }}
                        >
                          {item.quantity || 1}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateCartItemQuantity(
                              item.id,
                              (item.quantity || 1) + 1
                            )
                          }
                          sx={{
                            width: '24px',
                            height: '24px',
                            border: '1px solid #ddd',
                            borderRadius: '2px',
                            '&:hover': { bgcolor: '#f5f5f5' },
                          }}
                        >
                          <AddIcon sx={{ fontSize: '14px' }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => removeFromCart(item.id)}
                          sx={{
                            marginLeft: 'auto',
                            color: '#999',
                            '&:hover': { color: '#000' },
                          }}
                        >
                          <CloseIcon sx={{ fontSize: '16px' }} />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          {/* Subtotal & Checkout */}
          {cart.length > 0 && (
            <Box
              sx={{
                p: 3,
                borderTop: '1px solid #ddd',
                bgcolor: '#fff',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: '#000',
                    textTransform: 'uppercase',
                  }}
                >
                  Subtotal
                </Typography>
                <Typography
                  sx={{
                    fontSize: '1.5rem',
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    letterSpacing: '0.05em',
                    color: '#000',
                  }}
                >
                  $ {subtotal.toFixed(2)}
                </Typography>
              </Box>

              <Button
                fullWidth
                onClick={() => {
                  setCartDrawerOpen(false);
                  router.push('/cart');
                }}
                sx={{
                  bgcolor: '#000',
                  color: '#fff',
                  py: 1.5,
                  fontSize: '0.8rem',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  letterSpacing: '0.5em',
                  textTransform: 'uppercase',
                  borderRadius: 0,
                  boxShadow: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                  '&:hover': {
                    bgcolor: '#333',
                  },
                }}
                endIcon={<ArrowForwardIcon sx={{ fontSize: '18px' }} />}
              >
                Go to Cart
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
}
