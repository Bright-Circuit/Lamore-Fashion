"use client";

import { useState } from 'react';
import Link from 'next/link';
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { Button } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { products } from '../../data/products';
import { useStore } from '../../store/useStore';

export default function HomePage() {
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

  const collections = [
    {
      id: 1,
      image:
        "/images/hero-images/hero1.jpg",
    },
    {
      id: 2,
      image:
        "/images/hero-images/hero2.jpg",
    },
    {
      id: 3,
      image:
        "/images/hero-images/hero3.jpg",
    },
  ];

  return (
    <Box>
      {/* TOP COLLECTION HERO */}
      <Box sx={{ bgcolor: "#fff", py: { xs: 6, md: 4 } }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: "400px", sm: "500px", md: "700px" },
            }}
          >
            <Grid
              container
              spacing={2}
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
              }}
            >
              {collections.map((collection) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={collection.id}
                  sx={{
                    position: "relative",
                    height: { xs: "300px", sm: "400px", md: "700px" },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      overflow: "hidden",
                      '& img': {
                        transition: 'transform 0.6s ease-in-out',
                      },
                      '&:hover img': {
                        transform: 'scale(1.1)',
                      },
                    }}
                  >
                    {/* Background Image */}
                    <img
                      src={collection.image}
                      alt={collection.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* TOP COLLECTION TITLE - Overlay */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 50,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                // justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "2.5rem", sm: "3.5rem", md: "8rem" },
                  fontWeight: 300,
                  color: "#fff",
                  fontFamily: "serif",
                  letterSpacing: "0.15em",
                  textAlign: "left",
                  textShadow: "3px 3px 12px rgba(0, 0, 0, 0.4)",
                  lineHeight: 1.1,
                }}
              >
                TOP <br /> COLLECTION
              </Typography>
            </Box>
          </Box>
        </Container>
        
      </Box>

      {/* ABOUT SECTION */}
      <Box
        sx={{
          bgcolor: '#F6F4F0',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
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
                fontSize: '12px',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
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
      </Box>



      {/* CATALOGUE SECTION */}
      <Box
        sx={{
          bgcolor: '#fff',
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
            CATALOGUE
          </Typography>

          {/* Section Heading */}
          <Typography
            sx={{
              fontSize: { xs: '1.8rem', md: '2.8rem' },
              fontWeight: 400,
              letterSpacing: '0.05em',
              color: '#000',
              textAlign: 'center',
              mb: 6,
            }}
          >
            EXPLORE PREMIUM FASHION
          </Typography>

          {/* Products Grid */}
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {products.slice(0, 4).map((product) => (
              <Grid item xs={6} sm={6} md={3} key={product.id}>
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      cursor: 'pointer',
                    }}
                    onMouseEnter={() => setHoveredProductId(product.id)}
                    onMouseLeave={() => setHoveredProductId(null)}
                  >
                  {/* Product Image */}
                  <Box
                    sx={{
                      width: '100%',
                      paddingBottom: '125%',
                      position: 'relative',
                      overflow: 'hidden',
                      bgcolor: '#e0e0e0',
                      mb: 2,
                      '& img': {
                        transition: 'transform 1.2s ease-in-out',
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

            {/* FEATURED PRODUCT SECTION */}
      <Box sx={{ bgcolor: '#F6F4F0', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
            {/* LEFT - PRODUCT IMAGE */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  width: '100%',
                  paddingBottom: '120%',
                  position: 'relative',
                  overflow: 'hidden',
                  bgcolor: '#e8e8e8',
                }}
              >
                <img
                  src={products[0]?.image}
                  alt="Featured Product"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
            </Grid>

            {/* RIGHT - PRODUCT DETAILS */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {/* Title */}
                <Typography
                  sx={{
                    fontSize: { xs: '1.8rem', md: '2.5rem' },
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: '#000',
                    textTransform: 'uppercase',
                    lineHeight: 1.2,
                  }}
                >
                  {products[0]?.name}
                </Typography>

                {/* Price */}
                <Typography
                  sx={{
                    fontSize: '1.5rem',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 200,
                    color: '#000',
                    letterSpacing: '0.02em',
                  }}
                >
                  $ {products[0]?.price.toFixed(0)}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    lineHeight: 1.8,
                    color: '#666',
                    letterSpacing: '0.02em',
                  }}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                </Typography>

                {/* Size Selection */}
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      color: '#666',
                      mb: 2,
                      textTransform: 'uppercase',
                    }}
                  >
                    SELECT SIZES
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                      <Button
                        key={size}
                        sx={{
                          width: '45px',
                          height: '45px',
                          border: '1px solid #ddd',
                          bgcolor: size === 'M' ? '#000' : '#fff',
                          color: size === 'M' ? '#fff' : '#000',
                          fontSize: '0.8rem',
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          borderRadius: 0,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          '&:hover': {
                            bgcolor: size === 'M' ? '#000' : '#f5f5f5',
                          },
                        }}
                      >
                        {size}
                      </Button>
                    ))}
                  </Box>
                </Box>

                {/* Color Selection */}
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      color: '#666',
                      mb: 2,
                      textTransform: 'uppercase',
                    }}
                  >
                    SELECT COLOR
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    {[
                      { name: 'Beige', value: '#F5E6D3' },
                      { name: 'Green', value: '#A8C686' },
                      { name: 'Black', value: '#000000' },
                    ].map((color) => (
                      <Box
                        key={color.value}
                        sx={{
                          width: '45px',
                          height: '45px',
                          bgcolor: color.value,
                          border: color.value === '#000000' ? '2px solid #000' : '1px solid #ddd',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: '#000',
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Add to Cart Button */}
                <Button
                  fullWidth
                  onClick={() => handleAddToCart(products[0])}
                  sx={{
                    bgcolor: '#000',
                    color: '#fff',
                    py: 2,
                    px: 8,
                    mt: 3,
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.5em',
                    textTransform: 'uppercase',
                    fontFamily: 'Inter, sans-serif',
                    borderRadius: 0,
                    boxShadow: 'none',
                    '&:hover': {
                      bgcolor: '#333',
                    },
                  }}
                  endIcon={<ShoppingCartIcon sx={{ fontSize: '20px' }} />}
                >
                  ADD TO CART
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
