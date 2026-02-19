import { useEffect, useState } from "react";
import { Container, Typography, Button, Dialog, Box } from "@mui/material";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userService";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchUsers = async () => {
    console.log("Fetching users...");
    const data  = await getUsers();
    console.log("Users fetched:", data);
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = () => {
    setSelectedUser(null);
    setOpenForm(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpenForm(true);
  };

  const handleSubmit = async (formData) => {
    if (selectedUser) {
      await updateUser(selectedUser.id, formData);
    } else {
      await createUser(formData);
    }

    setOpenForm(false);
    fetchUsers();
  };

  const handleDelete = async () => {
    await deleteUser(deleteId);
    setDeleteId(null);
    fetchUsers();
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>

      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Button variant="contained" onClick={handleAdd}>
          Add User
        </Button>
      </Box>

      <UserList
        users={users}
        onEdit={handleEdit}
        onDelete={(id) => setDeleteId(id)}
      />

      {/* Form Dialog */}
      <Dialog
  open={openForm}
  onClose={() => setOpenForm(false)}
  fullWidth
  maxWidth="sm"   // 👈 cleaner way instead of custom 700px
>
  <DialogTitle sx={{ fontSize: 22, fontWeight: 600 }}>
    {selectedUser ? "Edit User" : "Add User"}
  </DialogTitle>

  <DialogContent dividers>
    <UserForm
      onSubmit={handleSubmit}
      defaultValues={selectedUser || {}}
    />
  </DialogContent>

  <DialogActions sx={{ px: 3, py: 2 }}>
    <Button
      onClick={() => setOpenForm(false)}
      variant="outlined"
    >
      Cancel
    </Button>

    <Button
      type="submit"
      form="user-form"
      variant="contained"
    >
      Save
    </Button>
  </DialogActions>
</Dialog>


      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </Container>
  );
};

export default UsersPage;
