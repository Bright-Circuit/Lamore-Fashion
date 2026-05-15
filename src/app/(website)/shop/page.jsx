'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { products } from '../../../data/products';
import { useStore } from '../../../store/useStore';

export default function ShopPage() {
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const addToCart = useStore((state) => state.addToCart);

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <Box>
      {/* HERO */}
      <Box
        sx={{
          bgcolor: '#F6F4F0',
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
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#000',
          }}
        >
          Shop
        </Typography>
      </Box>

      {/* PRODUCTS SECTION */}
      <Box
        sx={{
          bgcolor: '#FFF',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          {/* Section Label */}
          <Typography
            sx={{
                color: '#C99A6F',
                fontSize: '1rem',
                fontWeight: 600,
                letterSpacing: '0.5em',
                textAlign: 'center',
                mb: 2,
              }}
          >
            PRODUCTS
          </Typography>

          {/* Section Heading */}
          <Typography
            sx={{
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              fontWeight: 400,
              letterSpacing: '0.05em',
              color: '#000',
              textAlign: 'center',
              mb: 6,
            }}
          >
            EXPLORE OUR PRODUCTS
          </Typography>

          {/* Products Grid */}
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {products.map((product) => (
              <Grid item xs={6} sm={6} md={3} key={product.id}>
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      cursor: 'pointer',
                    }}
                    onMouseEnter={() => setHoveredProductId(product.id)}
                    onMouseLeave={() => setHoveredProductId(null)}
                  >
                  {/* Product Image Container */}
                  <Box
                    sx={{
                      width: '100%',
                      paddingBottom: '125%',
                      position: 'relative',
                      overflow: 'hidden',
                      bgcolor: '#e0e0e0',
                      mb: 2,
                      '& img': {
                        transition: 'transform 0.6s ease-in-out',
                      },
                      ...(hoveredProductId === product.id && {
                        '& img': {
                          transform: 'scale(1.1)',
                        },
                      }),
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />

                    {/* ADD TO CART Button - Show on Hover */}
                    {hoveredProductId === product.id && (
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 20,
                          left: 20,
                          right: 20,
                          zIndex: 10,
                          animation: 'fadeIn 0.2s ease-in',
                          '@keyframes fadeIn': {
                            from: { opacity: 0, transform: 'translateY(10px)' },
                            to: { opacity: 1, transform: 'translateY(0)' },
                          },
                        }}
                      >
                        <Button
                          variant="contained"
                          fullWidth
                          onClick={() => handleAddToCart(product)}
                          sx={{
                            bgcolor: '#fff',
                            color: '#000',
                            px: 2,
                            py: 1.5,
                            fontSize: '0.75rem',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 600,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            borderRadius: '2px',
                            boxShadow: 'none',
                            '&:hover': {
                              bgcolor: '#000',
                              color: '#fff',
                            },
                          }}
                          startIcon={<ShoppingCartIcon sx={{ fontSize: '18px' }} />}
                        >
                          ADD TO CART
                        </Button>
                      </Box>
                    )}
                  </Box>

                  {/* Product Name */}
                  <Typography
                    sx={{
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      color: '#444444',
                      mb: 1,
                      textTransform: 'uppercase',
                    }}
                  >
                    {product.name}
                  </Typography>

                  {/* Product Price */}
                  <Typography
                    sx={{
                      fontSize: '1rem',
                      fontFamily: 'Inter, sans-serif',
                      letterSpacing: '0.2em',
                      fontWeight: 400,
                      color: '#000',
                    }}
                  >
                    ${product.price.toFixed(2)}
                  </Typography>
                  </Box>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
