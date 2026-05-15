'use client';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '../../../components/common/Button';
import { useCustomer } from '../../../hooks/useCustomer';
import { useStore } from '../../../store/useStore';

export default function CustomerWishlistPage() {
  const { wishlist, isLoadingWishlist, removeFromWishlist } = useCustomer();
  const { addToCart } = useStore();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleRemove = async (productId) => {
    await removeFromWishlist({ productId });
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        My Wishlist
      </Typography>

      <Grid container spacing={3}>
        {wishlist?.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={product.image || '/images/placeholder.webp'}
                alt={product.name}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {product.name}
                </Typography>
                <Typography variant="h5" color="primary">
                  ${product.price}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  onClick={() => handleRemove(product.id)}
                >
                  Remove
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
