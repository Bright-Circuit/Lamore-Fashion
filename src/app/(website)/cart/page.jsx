'use client';

import { useRouter } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  IconButton,
  Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useHydration } from '../../../hooks/useHydration';
import { useStore } from '../../../store/useStore';

export default function CartPage() {
  const router = useRouter();
  const isHydrated = useHydration();
  const cart = useStore((state) => state.cart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateCartItemQuantity = useStore((state) => state.updateCartItemQuantity);

  // Show loading state or wait for hydration
  if (!isHydrated) {
    return (
      <Box sx={{ bgcolor: '#F7F7F7', minHeight: '100vh', py: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = 100; // Fixed discount amount
  const subtotal = itemsTotal - discount;
  const delivery = 300;
  const total = subtotal + delivery;

  return (
    <Box sx={{ bgcolor: '#F6F4F0', minHeight: '100vh', py: 8 }}>
      <Container maxWidth="lg">
        {cart.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography 
              variant="h4"
              sx={{ 
                fontWeight: 500, 
                fontSize: '2rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                mb: 4
              }}
            >
              your cart is empty
            </Typography>
            <Button 
              variant="contained" 
              onClick={() => router.push('/shop')}
              sx={{ 
                bgcolor: '#000',
                color: 'white',
                textTransform: 'uppercase',
                px: 6,
                py: 1.5,
                fontSize: '0.8rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                letterSpacing: '0.5em',
                borderRadius: 0,
                '&:hover': { bgcolor: '#333' },
              }}
            >
              Continue Shopping
            </Button>
          </Box>
        ) : (
          <Box sx={{py: 8}}>
            {/* Header */}
            <Typography 
              sx={{ 
                fontWeight: 400, 
                fontSize: '2.5rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                mb: 5,
                color: '#000'
              }}
            >
              YOUR COLLECTION
            </Typography>

            {/* Main Layout - Two Columns */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 360px' }, gap: 5 }}>
              {/* Left Column - Cart Items */}
              <Box>
                {cart.map((item, index) => (
                  <Box
                    key={item.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: '#fff',
                      borderRadius: '4px',
                      gap: 3,
                      // pb: 3,
                      p: 2,
                      borderBottom: index < cart.length - 1 ? '1px solid #E8E8E8' : 'none',
                      mb: 3,
                    }}
                  >
                    {/* Product Image */}
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.name}
                      sx={{
                        width: 100,
                        height: 120,
                        borderRadius: '4px',
                        objectFit: 'cover',
                        bgcolor: '#F5F5F5',
                        flexShrink: 0,
                      }}
                    />

                    {/* Product Details */}
                    <Box sx={{ flex: 1 }}>
                      {/* Title */}
                      <Typography 
                        sx={{ 
                          fontWeight: 500,
                          fontSize: '1rem',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          mb: 1,
                          color: '#000'
                        }}
                      >
                        {item.name}
                      </Typography>

                      {/* Description */}
                      <Typography 
                        sx={{ 
                          fontSize: '0.875rem',
                          color: '#666',
                          mb: 2,
                          letterSpacing: '0.06em',
                          lineHeight: 1.4,
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...
                      </Typography>

                      {/* Price */}
                      <Typography 
                        sx={{ 
                          fontWeight: 500,
                          fontSize: '1rem',
                          letterSpacing: '0.05em',
                          color: '#000',
                          mb: 2,
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        $ {item.price.toFixed(2)}
                      </Typography>

                      {/* Quantity and Remove */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                       

                         {/* Minus Button */}
                        <Box
                          onClick={() => updateCartItemQuantity(item.id, Math.max(1, item.quantity - 1))}
                          sx={{
                            width: 25,
                            height: 25,
                            border: '1px solid #999',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: 600,
                            color: '#000',
                            transition: 'all 0.2s ease',
                            '&:hover': { bgcolor: '#F5F5F5' },
                          }}
                        >
                          −
                        </Box>

                        {/* Quantity Display */}
                        <Typography 
                          sx={{ 
                            minWidth: 30,
                            fontFamily: 'Inter, sans-serif',
                            textAlign: 'center',
                            fontWeight: 500,
                            fontSize: '1rem',
                            color: '#000'
                          }}
                        >
                          {item.quantity}
                        </Typography>

                      

                         {/* Plus Button */}
                        <Box
                          onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                          sx={{
                            width: 25,
                            height: 25,
                            border: '1px solid #999',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: 600,
                            color: '#000',
                            transition: 'all 0.2s ease',
                            '&:hover': { bgcolor: '#F5F5F5' },
                          }}
                        >
                          +
                        </Box>
                        
                        {/* Remove Button */}
                        <IconButton 
                          onClick={() => removeFromCart(item.id)}
                          sx={{ 
                            ml: 'auto',
                            p: 0.5, 
                            color: '#9f9a9a',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.05)' }
                          }}
                        >
                          <CloseIcon sx={{ fontSize: 20 }} />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Right Column - Order Summary */}
              <Box
                sx={{
                  bgcolor: '#fff',
                  borderRadius: '4px',
                  p: 3,
                  height: 'fit-content',
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography 
                  sx={{ 
                    fontWeight: 500, 
                    fontSize: '1.4rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    mb: 3,
                    color: '#000'
                  }}
                >
                  ORDER SUMMARY
                </Typography>

                {/* Items Total */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#383636', fontFamily: 'Inter, sans-serif' }}>
                    Items Total
                  </Typography>
                  <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: '#2d2c2c', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                    $ {itemsTotal.toFixed(2)}
                  </Typography>
                </Box>

                {/* Discount */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#383636', fontFamily: 'Inter, sans-serif' }}>
                    Items Discount
                  </Typography>
                  <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: '#FF0000', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                    -$ {discount.toFixed(2)}
                  </Typography>
                </Box>

                {/* Subtotal */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, pb: 3, borderBottom: '1px solid #E8E8E8' }}>
                  <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#383636', fontFamily: 'Inter, sans-serif' }}>
                    Subtotal
                  </Typography>
                  <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: '#2d2c2c', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                    $ {subtotal.toFixed(2)}
                  </Typography>
                </Box>

                {/* Delivery */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#383636', fontFamily: 'Inter, sans-serif' }}>
                    Delivery
                  </Typography>
                  <Typography sx={{ fontWeight: 500, fontSize: '0.9rem', color: '#2d2c2c', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                    $ {delivery.toFixed(2)}
                  </Typography>
                </Box>

                {/* Total */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, pb: 3, borderBottom: '0.5px solid #979797' }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#000',fontFamily: 'Inter, sans-serif' }}>
                    Total
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', color: '#000', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                    $ {total.toFixed(2)}
                  </Typography>
                </Box>

                {/* Checkout Button */}
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => router.push('/checkout')}
                  endIcon={<ArrowForwardIcon sx={{ fontSize: '1.2rem' }} />}
                  sx={{
                    bgcolor: '#000',
                    color: 'white',
                    py: 1.5,
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    borderRadius: 0,
                    textTransform: 'uppercase',
                    fontFamily: 'Inter, sans-serif',
                    letterSpacing: '0.5em',
                    boxShadow: 'none',
                    '&:hover': {
                      bgcolor: '#333',
                      boxShadow: 'none',
                    },
                  }}
                >
                  Checkout
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}