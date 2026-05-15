'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  TextField,
  Divider,
  CircularProgress,
  Checkbox,
  IconButton,
} from '@mui/material';
import {
  LocationOn as LocationOnIcon,
  Payment as PaymentIcon,
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import Loader from '../../../components/common/Loader';
import { useCurrentUser } from '../../../hooks/useAuth';
import { useAddress } from '../../../hooks/useAddress';
import { usePayment } from '../../../hooks/usePayment';
import { useDelivery } from '../../../hooks/useDelivery';
import { useCheckout } from '../../../hooks/useCheckout';

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isLoading: isLoadingUser, isAuthenticated } = useCurrentUser();
  
  // Get selected item UUIDs from session storage
  const [selectedItemUuids, setSelectedItemUuids] = useState([]);
  
  useEffect(() => {
    const storedUuids = sessionStorage.getItem('selectedItemUuids');
    if (storedUuids) {
      setSelectedItemUuids(JSON.parse(storedUuids));
    } else {
      // No items selected, redirect to cart
      router.push('/cart');
    }
  }, [router]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoadingUser && !isAuthenticated) {
      const loginUrl = process.env.NEXT_PUBLIC_LOGIN_URL || 'http://localhost:3004/auth/login';
      window.location.href = `${loginUrl}?redirect=${encodeURIComponent('/auth/login-success?redirect=/checkout')}`;
    }
  }, [isLoadingUser, isAuthenticated]);

  // Fetch customer addresses, payment methods, and couriers
  const { addresses, isLoading: isLoadingAddresses, addAddress, isAddingAddress } = useAddress(user?.uuid);
  const { paymentMethods, isLoading: isLoadingPayments } = usePayment('ONLINE');
  const { couriers, isLoading: isLoadingCouriers } = useDelivery();
  const { prepareCheckoutAsync, isPreparing, preparedData } = useCheckout();

  // State management
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState(null);
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Select address & payment, 2: Review order
  const [addressForm, setAddressForm] = useState({
    country: '',
    contactName: '',
    mobileNumber: '',
    streetAddress: '',
    streetAddress2: '',
    province: '',
    district: '',
    city: '',
    zipCode: '',
    setAsDefault: false,
  });

  // Set default address when addresses are loaded
  useEffect(() => {
    if (addresses && addresses.length > 0 && !selectedAddressId) {
      const defaultAddress = addresses.find(addr => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      }
    }
  }, [addresses, selectedAddressId]);

  // Show loading state
  if (isLoadingUser || isLoadingAddresses || isLoadingPayments || isLoadingCouriers) {
    return <Loader fullScreen text="Loading checkout..." />;
  }

  // Don't render if not authenticated
  if (!isAuthenticated) {
    return <Loader fullScreen text="Redirecting to login..." />;
  }

  // No items selected
  if (selectedItemUuids.length === 0) {
    return <Loader fullScreen text="Redirecting to cart..." />;
  }

  const handleAddressChange = (e) => {
    const { name, value, checked, type } = e.target;
    setAddressForm({ 
      ...addressForm, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleAddAddress = async () => {
    try {
      // Map old form fields to new API fields
      const addressData = {
        addressLine1: addressForm.streetAddress,
        addressLine2: addressForm.streetAddress2,
        city: addressForm.city,
        district: addressForm.district,
        country: addressForm.country,
        postalCode: addressForm.zipCode,
        isDefault: addressForm.setAsDefault,
      };
      await addAddress(addressData);
      setOpenAddressModal(false);
      // Reset form
      setAddressForm({
        country: '',
        contactName: '',
        mobileNumber: '',
        streetAddress: '',
        streetAddress2: '',
        province: '',
        district: '',
        city: '',
        zipCode: '',
        setAsDefault: false,
      });
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const handleNext = async () => {
    if (!selectedAddressId) {
      alert('Please select a shipping address');
      return;
    }
    if (!selectedPaymentMethodId) {
      alert('Please select a payment method');
      return;
    }
    if (couriers.length === 0) {
      alert('No courier available. Please contact support.');
      return;
    }

    // Get the first courier UUID (as per instructions)
    const courierUuid = couriers[0]?.uuid;

    try {
      // Call prepare checkout API
      await prepareCheckoutAsync({
        selectedItemUuids,
        courierUuid,
        paymentMethodUuid: selectedPaymentMethodId,
        addressId: selectedAddressId,
        deliveryNotes: deliveryNotes || undefined,
      });

      // Move to next step
      setCheckoutStep(2);
    } catch (error) {
      console.error('Error preparing checkout:', error);
    }
  };

  const handlePlaceOrder = () => {
    // TODO: Implement place order API
    alert('Order placement functionality will be implemented next!');
    router.push('/');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Checkout
      </Typography>

      {checkoutStep === 1 ? (
        <Grid container spacing={3}>
          {/* Left Column - Shipping & Payment */}
          <Grid item xs={12} md={8}>
            {/* Shipping Address Section */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocationOnIcon sx={{ color: 'primary.main', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Shipping Address
                </Typography>
              </Box>

              {addresses.length === 0 ? (
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    You don&apos;t have any saved addresses. Please add a new address.
                  </Typography>
                  <Button 
                    variant="outlined" 
                    startIcon={<AddIcon />}
                    onClick={() => setOpenAddressModal(true)}
                  >
                    Add New Address
                  </Button>
                </Box>
              ) : (
                <>
                  <RadioGroup value={selectedAddressId} onChange={(e) => setSelectedAddressId(Number(e.target.value))}>
                    {addresses.map((address) => (
                      <FormControlLabel
                        key={address.id}
                        value={address.id}
                        control={<Radio />}
                        label={
                          <Box sx={{ ml: 1 }}>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              {address.addressLine1}
                              {address.isDefault && (
                                <Typography component="span" sx={{ ml: 1, color: 'primary.main', fontSize: '0.75rem' }}>
                                  (Default)
                                </Typography>
                              )}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {address.addressLine2 && `${address.addressLine2}, `}
                              {address.city}, {address.district}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {address.country}, {address.postalCode}
                            </Typography>
                          </Box>
                        }
                        sx={{ 
                          mb: 2, 
                          p: 2, 
                          border: '1px solid #E0E0E0', 
                          borderRadius: 1,
                          '&:hover': { bgcolor: '#F8F9FA' }
                        }}
                      />
                    ))}
                  </RadioGroup>
                  <Button 
                    variant="text" 
                    startIcon={<AddIcon />}
                    onClick={() => setOpenAddressModal(true)}
                  >
                    Add New Address
                  </Button>
                </>
              )}
            </Paper>

            {/* Payment Method Section */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PaymentIcon sx={{ color: 'primary.main', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Payment Method
                </Typography>
              </Box>

              <FormControl fullWidth>
                <Select
                  value={selectedPaymentMethodId || ''}
                  onChange={(e) => setSelectedPaymentMethodId(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="" disabled>
                    Select a payment method
                  </MenuItem>
                  {paymentMethods.map((method) => (
                    <MenuItem key={method.uuid} value={method.uuid}>
                      {method.name} {method.type === 'ONLINE' && '(Online)'}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Paper>

            {/* Delivery Notes Section */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Delivery Notes (Optional)
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Add any special instructions for delivery..."
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
              />
            </Paper>

            <Button
              variant="contained"
              fullWidth
              onClick={handleNext}
              disabled={!selectedAddressId || !selectedPaymentMethodId || isPreparing}
              sx={{ py: 1.5 }}
            >
              {isPreparing ? <CircularProgress size={24} /> : 'Next'}
            </Button>
          </Grid>

          {/* Right Column - Helper Info */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Checkout Process
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircleIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    1. Select Address & Payment
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Choose your delivery address and payment method
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <Box sx={{ width: 24, height: 24, borderRadius: '50%', border: '2px solid #E0E0E0', mr: 1, mt: 0.5 }} />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    2. Review & Place Order
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Review your order and confirm
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      ) : (
        <Grid container spacing={3}>
          {/* Left Column - Order Summary */}
          <Grid item xs={12} md={8}>
            {/* Order Items */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Items
              </Typography>
              {preparedData?.items?.map((item) => (
                <Box key={item.itemUuid} sx={{ display: 'flex', mb: 2, pb: 2, borderBottom: '1px solid #E0E0E0' }}>
                  <Box
                    component="img"
                    src={item.imageUrl || '/images/placeholder.png'}
                    alt={item.productTitle}
                    sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mr: 2 }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {item.productTitle}
                    </Typography>
                    {item.variantTitle && (
                      <Typography variant="body2" color="text.secondary">
                        {item.variantTitle}
                      </Typography>
                    )}
                    <Typography variant="body2" color="text.secondary">
                      Quantity: {item.quantity} × LKR {item.unitPrice.toFixed(2)}
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    LKR {item.totalPrice.toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Paper>

            {/* Delivery Address */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Delivery Address
              </Typography>
              {preparedData?.deliveryAddress ? (
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {preparedData.deliveryAddress.fullName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {preparedData.deliveryAddress.addressLine1}
                  </Typography>
                  {preparedData.deliveryAddress.addressLine2 && (
                    <Typography variant="body2" color="text.secondary">
                      {preparedData.deliveryAddress.addressLine2}
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    {preparedData.deliveryAddress.city}, {preparedData.deliveryAddress.province}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {preparedData.deliveryAddress.postalCode}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Phone: {preparedData.deliveryAddress.phoneNumber}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Email: {preparedData.deliveryAddress.email}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No delivery address available
                </Typography>
              )}
            </Paper>

            {/* Payment & Delivery */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Payment & Delivery
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Payment Method:</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {preparedData?.paymentMethod?.paymentMethodName}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Courier Service:</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {preparedData?.courier?.courierName}
                </Typography>
              </Box>
              {preparedData?.deliveryNotes && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Delivery Notes:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {preparedData.deliveryNotes}
                  </Typography>
                </Box>
              )}
            </Paper>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={() => setCheckoutStep(1)}
                sx={{ flex: 1 }}
              >
                Back
              </Button>
              <Button
                variant="contained"
                onClick={handlePlaceOrder}
                sx={{ flex: 2, py: 1.5 }}
              >
                Place Order
              </Button>
            </Box>
          </Grid>

          {/* Right Column - Price Summary */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Summary
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography variant="body2">Subtotal:</Typography>
                <Typography variant="body2">LKR {preparedData?.priceBreakdown?.subtotal.toFixed(2)}</Typography>
              </Box>
              {preparedData?.priceBreakdown?.promoDiscount > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                  <Typography variant="body2">Promo Discount:</Typography>
                  <Typography variant="body2" sx={{ color: 'success.main' }}>
                    -LKR {preparedData.priceBreakdown.promoDiscount.toFixed(2)}
                  </Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography variant="body2">Shipping:</Typography>
                <Typography variant="body2">
                  {preparedData?.courier?.isFreeShipping ? (
                    <Typography component="span" sx={{ color: 'success.main' }}>FREE</Typography>
                  ) : (
                    `LKR ${preparedData?.courier?.shippingCost.toFixed(2)}`
                  )}
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  LKR {preparedData?.priceBreakdown?.total.toFixed(2)}
                </Typography>
              </Box>
              {preparedData?.promoCode && (
                <Box sx={{ mt: 2, p: 1.5, bgcolor: 'success.lighter', borderRadius: 1 }}>
                  <Typography variant="caption" sx={{ color: 'success.main' }}>
                    Promo code applied: {preparedData.promoCode}
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Add Shipping Address Modal */}
      <Modal
        open={openAddressModal}
        onClose={() => setOpenAddressModal(false)}
        maxWidth="md"
        fullWidth
        showCloseButton={false}
      >
        <Box sx={{ position: 'relative', p: 2 }}>
          {/* Custom Close Button */}
          <IconButton
            onClick={() => setOpenAddressModal(false)}
            sx={{
              position: 'absolute',
              right: 16,
              top: 16,
              bgcolor: 'primary.main',
              color: '#fff',
              width: 32,
              height: 32,
              '&:hover': {
                bgcolor: '#FF7A2E',
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, textAlign: 'center', fontSize: '1.1rem' }}>
            Add Shipping Address
          </Typography>

          {/* Country/Region */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
              Country/Region
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <Select
                    name="country"
                    value={addressForm.country}
                    onChange={handleAddressChange}
                    displayEmpty
                    sx={{ 
                      borderRadius: 1,
                      fontSize: '0.875rem',
                      height: 48,
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#E0E0E0',
                      }
                    }}
                  >
                    <MenuItem value="">Select country</MenuItem>
                    <MenuItem value="Sri Lanka">Sri Lanka</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          {/* Contact Information */}
          <Typography variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
            Contact Information
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6}>
              <Input
                placeholder="Contact Name"
                name="contactName"
                value={addressForm.contactName}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Input
                placeholder="Mobile Number"
                name="mobileNumber"
                value={addressForm.mobileNumber}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
          </Grid>

          {/* Address */}
          <Typography variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
            Address
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Input
                placeholder="Street Address"
                name="streetAddress"
                value={addressForm.streetAddress}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                placeholder="Street Address (Optional)"
                name="streetAddress2"
                value={addressForm.streetAddress2}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <Select
                  name="province"
                  value={addressForm.province}
                  onChange={handleAddressChange}
                  displayEmpty
                  sx={{ 
                    borderRadius: 1,
                    fontSize: '0.875rem',
                    height: 48,
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#E0E0E0',
                    }
                  }}
                >
                  <MenuItem value="">Province</MenuItem>
                  <MenuItem value="Western">Western</MenuItem>
                  <MenuItem value="Central">Central</MenuItem>
                  <MenuItem value="Southern">Southern</MenuItem>
                  <MenuItem value="Northern">Northern</MenuItem>
                  <MenuItem value="Eastern">Eastern</MenuItem>
                  <MenuItem value="North Western">North Western</MenuItem>
                  <MenuItem value="North Central">North Central</MenuItem>
                  <MenuItem value="Uva">Uva</MenuItem>
                  <MenuItem value="Sabaragamuwa">Sabaragamuwa</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <Select
                  name="district"
                  value={addressForm.district}
                  onChange={handleAddressChange}
                  displayEmpty
                  sx={{ 
                    borderRadius: 1,
                    fontSize: '0.875rem',
                    height: 48,
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#E0E0E0',
                    }
                  }}
                >
                  <MenuItem value="">District</MenuItem>
                  <MenuItem value="Colombo">Colombo</MenuItem>
                  <MenuItem value="Gampaha">Gampaha</MenuItem>
                  <MenuItem value="Kalutara">Kalutara</MenuItem>
                  <MenuItem value="Kandy">Kandy</MenuItem>
                  <MenuItem value="Matale">Matale</MenuItem>
                  <MenuItem value="Nuwara Eliya">Nuwara Eliya</MenuItem>
                  <MenuItem value="Galle">Galle</MenuItem>
                  <MenuItem value="Matara">Matara</MenuItem>
                  <MenuItem value="Hambantota">Hambantota</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Input
                placeholder="City"
                name="city"
                value={addressForm.city}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Input
                placeholder="Zip Code"
                name="zipCode"
                value={addressForm.zipCode}
                onChange={handleAddressChange}
                fullWidth
                sx={{ 
                  borderRadius: 1,                
                  '& .MuiInputBase-input': {
                    py: 1.7,
                    fontSize: '0.875rem',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#E0E0E0',
                  }
                }}
              />
            </Grid>
          </Grid>

          {/* Set as default checkbox */}
          <FormControlLabel
            control={
              <Checkbox 
                name="setAsDefault"
                checked={addressForm.setAsDefault}
                onChange={handleAddressChange}
                sx={{
                  color: 'primary.main',
                  '&.Mui-checked': {
                    color: '#FF8C42',
                  },
                }}
              />
            }
            label="Set as default address"
            sx={{ mb: 0 }}
          />

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={() => setOpenAddressModal(false)}
              sx={{ 
                px: 4,
                py: 0.8,
                fontSize: '0.875rem',
                borderColor: '#E0E0E0',
                color: '#666',
                borderRadius: 1,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#BDBDBD',
                  bgcolor: 'transparent',
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleAddAddress}
              disabled={isAddingAddress}
              sx={{ 
                px: 4,
                py: 0.8,
                fontSize: '0.875rem',
                bgcolor: 'primary.main',
                color: '#fff',
                borderRadius: 1,
                textTransform: 'none',
                '&:hover': {
                  bgcolor: '#FF7A2E',
                },
              }}
            >
              {isAddingAddress ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Confirm'}
            </Button>
          </Box>
        </Box>
      </Modal>
    </Container>
  );
}
