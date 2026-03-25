import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  TablePagination
} from "@mui/material";
import "../styles/ledger.css";

type LedgerData = {
  id: number;
  type: "Income" | "Expense";
  description: string;
  amount: number;
  date: string;
};

const rows: LedgerData[] = [
  { id: 1, type: "Income", description: "Hair Cut Service", amount: 500, date: "12 Mar 2026" },
  { id: 2, type: "Expense", description: "Shop Rent", amount: 8000, date: "10 Mar 2026" },
  { id: 3, type: "Income", description: "Facial Service", amount: 900, date: "09 Mar 2026" },
  { id: 4, type: "Expense", description: "Electricity Bill", amount: 2000, date: "08 Mar 2026" },
  { id: 5, type: "Income", description: "Hair Coloring", amount: 1200, date: "07 Mar 2026" }
];

const Ledger = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalIncome = 35000;
  const totalExpense = 10000;
  const netProfit = totalIncome - totalExpense;

  const handleChangePage = (_: any, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ p: 3, background: "#f4f6f8", minHeight: "93vh" }}>

      <Typography variant="h5" fontWeight="bold" mb={2}>
        Ledger Overview
      </Typography>

      {/* SUMMARY CARDS */}
      <Grid container spacing={2} mb={3}>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ borderLeft: "5px solid #22c55e" }}>
            <CardContent>
              <Typography variant="body2">Total Income</Typography>
              <Typography variant="h6">${totalIncome}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ borderLeft: "5px solid #ef4444" }}>
            <CardContent>
              <Typography variant="body2">Total Expense</Typography>
              <Typography variant="h6">${totalExpense}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ borderLeft: "5px solid #3b82f6" }}>
            <CardContent>
              <Typography variant="body2">Net Profit</Typography>
              <Typography variant="h6">${netProfit}</Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* LEDGER TABLE */}

      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell className="table-header">S.no</TableCell>
              <TableCell className="table-header">Type</TableCell>
              <TableCell className="table-header">Description</TableCell>
              <TableCell className="table-header">Date</TableCell>
              <TableCell className="table-header">Amount</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>

                  <TableCell>
                    <span
                      style={{
                        color: row.type === "Income" ? "#22c55e" : "#ef4444",
                        fontWeight: 600
                      }}
                    >
                      {row.type}
                    </span>
                  </TableCell>

                  <TableCell>{row.description}</TableCell>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.amount}</TableCell>
                </TableRow>
              ))}
          </TableBody>

        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

    </Box>
  );
};

export default Ledger;