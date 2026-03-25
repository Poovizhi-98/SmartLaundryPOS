import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  TablePagination,
  Paper
} from "@mui/material";

import "../styles/orders.css";

const Orders = () => {

  const orders = [
    { id: 1, customer: "Arun", service: "Hair Cut", price: 300 },
    { id: 2, customer: "Rahul", service: "Facial", price: 900 },
    { id: 3, customer: "Vijay", service: "Beard Trim", price: 200 },
    { id: 4, customer: "Ajay", service: "Hair Color", price: 1200 },
    { id: 5, customer: "Kumar", service: "Face Wash", price: 150 },
    { id: 5, customer: "Cannel", service: "Face Wash", price: 150 }
  ];

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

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
    <div className="orders-container">

      <h1>Orders</h1>

      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell className="table-header">S.no</TableCell>
              <TableCell className="table-header">Customer</TableCell>
              <TableCell className="table-header">Service</TableCell>
              <TableCell className="table-header">Price</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((o) => (
                <TableRow key={o.id}>
                  <TableCell>{o.id}</TableCell>
                  <TableCell>{o.customer}</TableCell>
                  <TableCell>{o.service}</TableCell>
                  <TableCell>₹{o.price}</TableCell>
                </TableRow>
              ))}
          </TableBody>

        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={orders.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

    </div>
  );
};

export default Orders;