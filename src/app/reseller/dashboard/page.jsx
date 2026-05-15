'use client';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Card from '../../../components/common/Card';
import { useReseller } from '../../../hooks/useReseller';

export default function ResellerDashboardPage() {
  const { dashboard, isLoadingDashboard } = useReseller();

  const stats = dashboard || {
    totalSales: 0,
    totalRevenue: 0,
    inventoryCount: 0,
    pendingSales: 0,
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Reseller Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <Typography variant="h6" color="text.secondary">
              Total Sales
            </Typography>
            <Typography variant="h3" sx={{ mt: 2 }}>
              {stats.totalSales}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <Typography variant="h6" color="text.secondary">
              Total Revenue
            </Typography>
            <Typography variant="h3" sx={{ mt: 2 }}>
              ${stats.totalRevenue.toFixed(2)}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <Typography variant="h6" color="text.secondary">
              Inventory
            </Typography>
            <Typography variant="h3" sx={{ mt: 2 }}>
              {stats.inventoryCount}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <Typography variant="h6" color="text.secondary">
              Pending Sales
            </Typography>
            <Typography variant="h3" sx={{ mt: 2 }}>
              {stats.pendingSales}
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
