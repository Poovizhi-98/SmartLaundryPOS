import { useState } from "react";
import "../../styles/customers.css";
import Modal from "./Modal";

import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

interface Customer {
  id: string;
  name: string;
  phone: string;
}

function Customers() {

  const [customers, setCustomers] = useState<Customer[]>([
    { id: "1", name: "Arun", phone: "9876543210" },
    { id: "2", name: "Kumar", phone: "9123456780" },
    { id: "3", name: "Ravi", phone: "9988776655" }
  ]);

  const [search, setSearch] = useState("");

  const [modal, setModal] = useState(false);
  const [modalAction, setModalAction] = useState<"add" | "edit" | "delete">("add");

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");

  const [editId, setEditId] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);


  const openModal = (action: "add" | "edit" | "delete", customer?: Customer) => {

    setModalAction(action);

    if (action === "edit" && customer) {
      setEditId(customer.id);
      setCustomerName(customer.name);
      setPhone(customer.phone);
    }

    if (action === "delete" && customer) {
      setDeleteId(customer.id);
    }

    if (action === "add") {
      setCustomerName("");
      setPhone("");
    }

    setModal(true);
  };


  const handleSave = () => {

    if (!customerName || !phone) return;

    if (modalAction === "edit") {

      setCustomers(customers.map(c =>
        c.id === editId
          ? { ...c, name: customerName, phone }
          : c
      ));

    } else {

      const newCustomer: Customer = {
        id: Date.now().toString(),
        name: customerName,
        phone
      };

      setCustomers([...customers, newCustomer]);
    }

    setModal(false);
  };


  const confirmDelete = () => {

    if (deleteId) {
      setCustomers(customers.filter(c => c.id !== deleteId));
    }

    setModal(false);
  };


  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );


  return (

    <div className="category-container">

      {/* TOP BAR */}

      <div className="category-top">

        <div className="left"></div>

        <div className="right">

          <input
            className="search-box"
            placeholder="Search by customer name"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
          />

          <button
            className="add-btn"
            onClick={() => openModal("add")}
          >
            ADD CUSTOMER
          </button>

        </div>

      </div>


      {/* TABLE */}

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell className="table-header">S.No</TableCell>
              <TableCell className="table-header">Customer Name</TableCell>
              <TableCell className="table-header">Phone</TableCell>
              <TableCell className="table-header">Actions</TableCell>

            </TableRow>

          </TableHead>


          <TableBody>

            {filtered.length === 0 ? (

              <TableRow>
                <TableCell colSpan={4} align="center">
                  No customers
                </TableCell>
              </TableRow>

            ) : (

              filtered
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((c, index) => (

                  <TableRow key={c.id}>

                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    <TableCell>{c.name}</TableCell>

                    <TableCell>{c.phone}</TableCell>

                    <TableCell>

                      <Tooltip title="Edit">

                        <IconButton
                          onClick={() => openModal("edit", c)}
                        >

                          <EditIcon />

                        </IconButton>

                      </Tooltip>


                      <Tooltip title="Delete">

                        <IconButton
                          onClick={() => openModal("delete", c)}
                        >

                          <DeleteOutlineIcon style={{ color: "red" }} />

                        </IconButton>

                      </Tooltip>

                    </TableCell>

                  </TableRow>

                ))

            )}

          </TableBody>

        </Table>


        <TablePagination
          rowsPerPageOptions={[5, 10, 15]}
          component="div"
          count={filtered.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />

      </TableContainer>


      {/* MODAL */}

      {modal && (

        <Modal
          title={
            modalAction === "add"
              ? "Add Customer"
              : modalAction === "edit"
                ? "Edit Customer"
                : "Delete Customer"
          }
          onClose={() => setModal(false)}
        >

          {modalAction === "delete" ? (

            <>
              <p>Are you sure you want to delete this customer?</p>

              <div className="delete-actions">

                <button
                  className="delete-btn"
                  onClick={confirmDelete}
                >
                  Delete
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>

              </div>
            </>

          ) : (

            <>

              <input
                className="modal-input"
                placeholder="Customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />

              <input
                className="modal-input"
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <div className="modal-actions">

                <button
                  className="cancel-btn"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="save-btn"
                  onClick={handleSave}
                >
                  Save
                </button>

              </div>

            </>

          )}

        </Modal>

      )}

    </div>

  );
}

export default Customers;