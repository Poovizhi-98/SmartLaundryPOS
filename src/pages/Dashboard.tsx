import React from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem
} from "@mui/material";
import DonutChart from "./DonutChart";
import SalesChart from "./SalesChart";

const Dashboard = () => {
  return (
    <Box sx={{ p: 3, background: "#f4f6f8", maxHeight: "93vh", overflowY: "auto" }}>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight="bold">
            Dashboard Overview
          </Typography>
        </Box>

      </Box>

      {/* MONTHLY OVERVIEW */}
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Monthly Overview
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ borderLeft: "5px solid #22c55e" }}>
            <CardContent>
              <Typography variant="body2">Revenue</Typography>
              <Typography variant="h6">QAR 6109.09</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ borderLeft: "5px solid #3b82f6" }}>
            <CardContent>
              <Typography variant="body2">Orders</Typography>
              <Typography variant="h6">19</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ borderLeft: "5px solid #f59e0b" }}>
            <CardContent>
              <Typography variant="body2">Total Sales</Typography>
              <Typography variant="h6">QAR 6828.00</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ borderLeft: "5px solid red" }}>
            <CardContent>
              <Typography variant="body2">Outstanding Balance</Typography>
              <Typography variant="h6">QAR 40456.36</Typography>

              <Typography color="primary" fontSize={13}>
                View Ledger →
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* FILTER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mt: 3,
          mb: 2
        }}
      >
        <Select size="small" defaultValue="mar">
          <MenuItem value="jan">2026 - Jan</MenuItem>
          <MenuItem value="feb">2026 - Feb</MenuItem>
          <MenuItem value="mar">2026 - Mar</MenuItem>
        </Select>
      </Box>

      {/* CHART CARDS */}
      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 4 }}>
          <DonutChart title="Today's Orders" />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <DonutChart title="Yesterday Orders" />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <DonutChart title="This Month Orders" />
        </Grid>

      </Grid>
      <Grid container sx={{ mt: 4 }}>
        <Grid size={{ xs: 12 }}>
          <SalesChart />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;