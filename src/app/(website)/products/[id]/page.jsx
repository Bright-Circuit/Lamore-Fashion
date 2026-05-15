'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { products } from '../../../../data/products';
import { useStore } from '../../../../store/useStore';

export default function ProductPage({ params }) {
  const { id } = params;
  const router = useRouter();
  const product = products.find((p) => p.id === parseInt(id));
  const addToCart = useStore((state) => state.addToCart);
  const showSnackbar = useStore((state) => state.showSnackbar);
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#000000');


  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'Beige', value: '#F5E6D3' },
    { name: 'Green', value: '#A8C686' },
    { name: 'Black', value: '#000000' },
  ];

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        selectedSize,
        selectedColor,
      });
      showSnackbar(`${product.name} added to cart!`, 'success');
    }
  };

  if (!product) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5">Product not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#FFF', py: { xs: 4, md: 8 }, mt: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          {/* LEFT SIDE - PRODUCT IMAGE */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: '100%',
                paddingBottom: '100%',
                position: 'relative',
                overflow: 'hidden',
                bgcolor: '#e0e0e0',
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
            </Box>
          </Grid>

          {/* RIGHT SIDE - PRODUCT DETAILS */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Product Title */}
              <Typography
                sx={{
                  fontSize: { xs: '1.5rem', md: '2.2rem' },
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  color: '#000',
                  textTransform: 'uppercase',
                }}
              >
                {product.name}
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
                $ {product.price.toFixed(0)}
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
                {product.shortDescription}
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
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  {sizes.map((size) => (
                    <Button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      sx={{
                        minWidth: '50px',
                        height: '50px',
                        border: '1px solid #ddd',
                        bgcolor: selectedSize === size ? '#000' : '#fff',
                        color: selectedSize === size ? '#fff' : '#000',
                        fontSize: '0.85rem',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        borderRadius: 0,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        '&:hover': {
                          bgcolor: selectedSize === size ? '#000' : '#f5f5f5',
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
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {colors.map((color) => (
                    <Box
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      sx={{
                        width: '50px',
                        height: '50px',
                        bgcolor: color.value,
                        border: selectedColor === color.value ? '2px solid #000' : '1px solid #ddd',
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
                onClick={handleAddToCart}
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

        {/* PRODUCT DESCRIPTION SECTION */}
        <Box sx={{ mt: 8, py: 6, borderTop: '1px solid #e0e0e0' }}>
          <Typography
            sx={{
              fontSize: '1.5rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              color: '#000',
              mb: 3,
              textTransform: 'uppercase',
            }}
          >
            About This Product
          </Typography>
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
            {product.description}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
