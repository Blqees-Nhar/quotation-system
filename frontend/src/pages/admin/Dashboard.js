import React from 'react';


import { 
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Divider,
  Stack
} from '@mui/material';
import {
  RequestQuote as QuotesIcon,
  CheckCircle as ApprovedIcon,
  Pending as PendingIcon,
  Cancel as RejectedIcon
} from '@mui/icons-material';

const StatCard = ({ title, value, icon, color }) => (
  <Card sx={{ height: '100%', borderRadius: '12px' }}>
    <CardContent>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
          {icon}
        </Avatar>
        <Box>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4">{value}</Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  // هذه البيانات يمكن جلبها من API
  const stats = {
    totalRequests: 42,
    totalQuotations: 36,
    approvedQuotations: 28,
    pendingQuotations: 5,
    rejectedQuotations: 3
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid sx={{ width: { xs: '100%', sm: '50%', md: '20%' } }}>
          <StatCard
            title="Total Requests"
            value={stats.totalRequests}
            icon={<QuotesIcon />}
            color="info.light"
          />
        </Grid>
        <Grid sx={{ width: { xs: '100%', sm: '50%', md: '20%' } }}>
          <StatCard
            title="Total Quotations"
            value={stats.totalQuotations}
            icon={<QuotesIcon />}
            color="primary.light"
          />
        </Grid>
        <Grid sx={{ width: { xs: '100%', sm: '50%', md: '20%' } }}>
          <StatCard
            title="Approved"
            value={stats.approvedQuotations}
            icon={<ApprovedIcon />}
            color="success.light"
          />
        </Grid>
        <Grid sx={{ width: { xs: '100%', sm: '50%', md: '20%' } }}>
          <StatCard
            title="Pending"
            value={stats.pendingQuotations}
            icon={<PendingIcon />}
            color="warning.light"
          />
        </Grid>
        <Grid sx={{ width: { xs: '100%', sm: '50%', md: '20%' } }}>
          <StatCard
            title="Rejected"
            value={stats.rejectedQuotations}
            icon={<RejectedIcon />}
            color="error.light"
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* يمكنك إضافة المزيد من المكونات هنا مثل الرسوم البيانية */}
    </Box>
   
  );
}