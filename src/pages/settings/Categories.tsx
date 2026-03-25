import { useEffect, useState } from "react";
import "../../styles/categories.css";
import Modal from "./Modal";
import { IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Tooltip } from "@mui/material";
import { toast } from "react-toastify";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

interface Category {
  id: string;
  name: string;
  count: number;
}

function Categories() {

  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);

  const [categoryName, setCategoryName] = useState("");

  const [modal, setModal] = useState(false);
  const [modalAction, setModalAction] = useState<"add" | "edit" | "delete">("add");

  const [editId, setEditId] = useState<string>("");

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [search, setSearch] = useState("");

  // Example fetch (replace with API)
  const fetchCategories = () => {

    setLoading(true);

    setTimeout(() => {

      setCategories([
        { id: "1", name: "CLEAN", count: 3 },
        { id: "2", name: "CLEANING", count: 3 },
        { id: "3", name: "DRESS WASH CLEANING SERVICES", count: 4 },
        { id: "4", name: "DRY CLEANING EXPRESS", count: 1 },
        { id: "5", name: "IRONING", count: 5 },
        { id: "6", name: "STEAM IRON", count: 2 },
        { id: "7", name: "BLANKET WASH", count: 3 },
        { id: "8", name: "SHOE CLEANING", count: 2 },
        { id: "9", name: "CARPET CLEANING", count: 1 },
        { id: "10", name: "CURTAIN WASH", count: 4 },
        { id: "11", name: "SOFA CLEANING", count: 2 },
        { id: "12", name: "PREMIUM WASH", count: 3 },
        { id: "13", name: "EXPRESS WASH", count: 2 },
        { id: "14", name: "WHITE CLOTH SPECIAL WASH", count: 1 },
        { id: "15", name: "STAIN REMOVAL", count: 3 },
      ]);

      setLoading(false);

    }, 500);

  };

  useEffect(() => {
    fetchCategories();
  }, []);


  const openModal = (action: "add" | "edit" | "delete", id?: string, name?: string) => {

    setModalAction(action);

    if (action === "edit") {
      setEditId(id!);
      setCategoryName(name!);
    }

    if (action === "delete") {
      setDeleteId(id!);
    }

    if (action === "add") {
      setModal(false);
      setCategoryName("");
    }

    setModal(true);

  };


  const handleSave = () => {

    if (!categoryName.trim()) {
      toast.error("Category name required");
      return;
    }

    if (modalAction === "edit") {

      setCategories(categories.map(c =>
        c.id === editId ? { ...c, name: categoryName } : c
      ));

      toast.success("Category updated");

    } else {

      const newCat = {
        id: Date.now().toString(),
        name: categoryName,
        count: 0
      };

      const updated = [...categories, newCat];

      setCategories(updated);

      // move to last page
      const lastPage = Math.floor(updated.length / rowsPerPage);
      setPage(lastPage);

      toast.success("Category added");
    }

    setModal(false);
  };


  const confirmDelete = () => {

    if (deleteId) {

      setCategories(categories.filter(c => c.id !== deleteId));

      toast.success("Category deleted");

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

  const filtered = categories.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );


  return (

    <div className="category-container">

      {/* TOP BAR */}

      <div className="category-top">

        <div className="left">
          <input type="checkbox" />
          <span>View deleted categories</span>
        </div>

        <div className="right">

          <input
            className="search-box"
            placeholder="Search by Category name"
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
            ADD CATEGORY
          </button>

        </div>

      </div>


      {/* TABLE */}

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell className="table-header">S.No</TableCell>
              <TableCell className="table-header">Category Name</TableCell>
              <TableCell className="table-header">Product Count</TableCell>
              <TableCell className="table-header">Actions</TableCell>

            </TableRow>

          </TableHead>


          <TableBody>

            {filtered.length === 0 ? (

              <TableRow>
                <TableCell colSpan={4} align="center">
                  No categories
                </TableCell>
              </TableRow>

            ) : (

              filtered
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((cat, index) => (

                  <TableRow key={cat.id}>

                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    <TableCell>{cat.name}</TableCell>

                    <TableCell>{cat.count}</TableCell>

                    <TableCell>

                      <Tooltip title="Edit">

                        <IconButton
                          onClick={() => openModal("edit", cat.id, cat.name)}
                        >
                          <EditIcon />
                        </IconButton>

                      </Tooltip>


                      <Tooltip title="Delete">

                        <IconButton
                          onClick={() => openModal("delete", cat.id)}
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


      {/* ADD / EDIT POPUP */}

      {modal && (

        <Modal
          title={
            modalAction === "add"
              ? "Add Category"
              : modalAction === "edit"
                ? "Edit Category"
                : "Delete Category"
          }
          onClose={() => setModal(false)}
        >

          {modalAction === "delete" ? (

            <>
              <p>Are you sure you want to delete this category?</p>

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
                placeholder="Category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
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
                  {modalAction === "edit" ? "Update" : "Save"}
                </button>

              </div>
            </>

          )}

        </Modal>

      )}
    </div>
  );
};

export default Categories;