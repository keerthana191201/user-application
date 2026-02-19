import { Box, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { userFormFields } from "../config/userFormConfig";
import GridTable from "../components/GridTable";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const UserList = ({ users, onEdit, onDelete }) => {
  // 🔥 Dynamic columns from config
  const columns = [
    ...userFormFields.map((field) => ({
      field: field.name,
      headerName: field.label,
      flex: 1,
      minWidth: 150,
    })),
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      flex: 1,
      minWidth: 180,
      renderCell: (params) => (
        <>
          <IconButton
  size="small"
  color="primary"
  onClick={() => onEdit(params.row)}
>
  <EditIcon fontSize="small" />
</IconButton>

<IconButton
  size="small"
  color="error"
  onClick={() => onDelete(params.row.id)}
>
  <DeleteIcon fontSize="small" />
</IconButton>

        </>
      ),
    },
  ];

  return (
    <Box
      sx={{
        height: 500,
        width: "100%",
        mt: 2,
        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "#f5f5f5",
          fontWeight: "bold",
        },
      }}
    >
      <GridTable
        rows={users || []}
        columns={columns}
        rowHeight={60}
      />
    </Box>
  );
};

export default UserList;
