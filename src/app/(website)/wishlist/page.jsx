'use client';

import {
  Container,
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  AddShoppingCart as AddShoppingCartIcon,
} from '@mui/icons-material';
import { useStore } from '../../../store/useStore';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore();

  return (
    <Box sx={{ bgcolor: '#F7F7F7', minHeight: '100vh', py: { xs: 2, md: 4 } }}>
      <Container maxWidth="lg">
        {wishlist.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '12px' }}>
            <Typography sx={{ fontWeight: 600, fontSize: '1rem' }}>
              Your wishlist is empty
            </Typography>
          </Paper>
        ) : (
          <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: '12px', bgcolor: 'white' }}>
            <Typography
              sx={{
                fontWeight: 700,
                mb: { xs: 2, md: 3 },
                fontSize: { xs: '1.25rem', md: '1.5rem' },
              }}
            >
              Wishlist ({wishlist.length})
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {wishlist.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: '10px',
                    border: '1px solid #F0F0F0',
                    bgcolor: 'white',
                  }}
                >
                  {/* IMAGE */}
                  <Box
                    component="img"
                    src={item.image || '/images/placeholder.webp'}
                    alt={item.name}
                    sx={{
                      width: { xs: 55, sm: 75, md: 100 },
                      height: { xs: 55, sm: 75, md: 100 },
                      borderRadius: '6px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />

                  {/* DETAILS */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.85rem', md: '1rem' },
                      }}
                    >
                      {item.name}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.875rem' },
                        color: '#666',
                        mb: 0.3,
                      }}
                    >
                      {item.description || 'Product description'}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.825rem' },
                        color: '#999',
                        mb: 0.6,
                      }}
                    >
                      {item.selectedColor || 'Red'} / {item.selectedSize || 'XL'}
                    </Typography>

                    {/* PRICE */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: '0.72rem', sm: '0.82rem', md: '0.95rem' },
                        }}
                      >
                        LKR {item.price?.toFixed(2)}
                      </Typography>

                      {item.originalPrice && item.originalPrice > item.price && (
                        <Typography
                          sx={{
                            color: '#999',
                            textDecoration: 'line-through',
                            fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.9rem' },
                          }}
                        >
                          LKR {item.originalPrice?.toFixed(2)}
                        </Typography>
                      )}

                    {/* BUTTON */}
                      <Button
                        startIcon={
                          <AddShoppingCartIcon
                            sx={{
                              fontSize: { xs: 12, sm: 18 },
                            }}
                          />
                        }
                        sx={{
                          ml: { xs: 0, sm: 'auto' },
                          mt: { xs: 0.5, sm: 0 },

                          px: 2,
                          py: 0.9,

                          fontSize: { xs: '0.7rem', sm: '0.85rem' },

                          gap: { xs: 0.5, sm: 1 },         
                          '& .MuiButton-startIcon': {
                            margin: 0,                     
                          },

                          bgcolor: '#FF8C42',
                          color: 'white',
                          borderRadius: '8px',
                          textTransform: 'none',

                          '&:hover': { bgcolor: '#FF7A29' },
                        }}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </Box>

                  {/* BIN */}
                  <IconButton
                    onClick={() => removeFromWishlist(item.id)}
                    sx={{
                      position: 'absolute',
                      top: 6,
                      right: 10,
                      width: { xs: 26, sm: 28, md: 36 },
                      height: { xs: 26, sm: 28, md: 36 },
                    }}
                  >
                    <DeleteIcon sx={{ fontSize: { xs: 16, sm: 18, md: 22 } }} />
                  </IconButton>
                </Box>
              ))}
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
