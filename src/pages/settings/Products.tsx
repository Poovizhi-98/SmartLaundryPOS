import { useState } from "react";
import "../../styles/products.css";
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

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

function Products() {

  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Shirt Wash",
      category: "Wash",
      price: 20,
      image: "https://via.placeholder.com/40"
    },
    {
      id: "2",
      name: "Suit Dry Clean",
      category: "Dry Clean",
      price: 120,
      image: "https://via.placeholder.com/40"
    },
    {
      id: "3",
      name: "Blanket Wash",
      category: "Heavy Wash",
      price: 200,
      image: "https://via.placeholder.com/40"
    }
  ]);

  const [search, setSearch] = useState("");

  const [modal, setModal] = useState(false);
  const [modalAction, setModalAction] = useState<"add" | "edit" | "delete">("add");

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const [editId, setEditId] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const openModal = (action: "add" | "edit" | "delete", product?: Product) => {

    setModalAction(action);

    if (action === "edit" && product) {
      setEditId(product.id);
      setProductName(product.name);
      setCategory(product.category);
      setPrice(product.price.toString());
    }

    if (action === "delete" && product) {
      setDeleteId(product.id);
    }

    if (action === "add") {
      setProductName("");
      setCategory("");
      setPrice("");
    }

    setModal(true);
  };

  const handleSave = () => {

    if (!productName || !category || !price) return;

    if (modalAction === "edit") {

      setProducts(products.map(p =>
        p.id === editId
          ? { ...p, name: productName, category, price: Number(price) }
          : p
      ));

    } else {

      const newProduct: Product = {
        id: Date.now().toString(),
        name: productName,
        category,
        price: Number(price),
        image: "https://via.placeholder.com/40"
      };

      setProducts([...products, newProduct]);
    }

    setModal(false);
  };

  const confirmDelete = () => {

    if (deleteId) {
      setProducts(products.filter(p => p.id !== deleteId));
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

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="category-container">

      {/* TOP BAR */}

      <div className="category-top">

        <div className="left"></div>

        <div className="right">

          <input
            className="search-box"
            placeholder="Search by product name"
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
            ADD PRODUCT
          </button>

        </div>

      </div>


      {/* TABLE */}

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell className="table-header">S.No</TableCell>
              <TableCell className="table-header">Image</TableCell>
              <TableCell className="table-header">Product</TableCell>
              <TableCell className="table-header">Category</TableCell>
              <TableCell className="table-header">Price</TableCell>
              <TableCell className="table-header">Actions</TableCell>

            </TableRow>

          </TableHead>


          <TableBody>

            {filtered.length === 0 ? (

              <TableRow>
                <TableCell colSpan={6} align="center">
                  No products
                </TableCell>
              </TableRow>

            ) : (

              filtered
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((p, index) => (

                  <TableRow key={p.id}>

                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    <TableCell>
                      <img src={p.image} width="40" />
                    </TableCell>

                    <TableCell>{p.name}</TableCell>

                    <TableCell>{p.category}</TableCell>

                    <TableCell>{p.price}</TableCell>

                    <TableCell>

                      <Tooltip title="Edit">
                        <IconButton onClick={() => openModal("edit", p)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete">
                        <IconButton onClick={() => openModal("delete", p)}>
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
              ? "Add Product"
              : modalAction === "edit"
                ? "Edit Product"
                : "Delete Product"
          }
          onClose={() => setModal(false)}
        >

          {modalAction === "delete" ? (

            <>
              <p>Are you sure you want to delete this product?</p>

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
                placeholder="Product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />

              <input
                className="modal-input"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />

              <input
                className="modal-input"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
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

export default Products;