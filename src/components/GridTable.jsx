import React, { useMemo } from "react";
import {
  DataGrid,
  useGridApiRef,
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarDensitySelector,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import Skeleton from "@mui/material/Skeleton";
import { useTheme } from "@mui/material/styles";

const GridTable = ({
  columns,
  rows,
  loading = false,
  rowHeight = 40,
  hideFooter = false,
  showToolbar = true,
  rowClassNameField,
}) => {
  const theme = useTheme();
  const apiRef = useGridApiRef();

  /* ---------------- Skeleton Rows ---------------- */

  const skeletonRows = useMemo(() => {
    return Array.from({ length: 5 }, (_, index) => ({
      id: index + 1,
      ...columns.reduce((acc, col) => {
        acc[col.field] = <Skeleton variant="text" width="100%" />;
        return acc;
      }, {}),
    }));
  }, [columns]);

  /* ---------------- Custom Toolbar ---------------- */

  const CustomGridToolbar = () => (
    <GridToolbarContainer>
      <GridToolbarColumnsButton />
      <GridToolbarFilterButton />
      <GridToolbarDensitySelector />
      <div style={{ flex: 1 }} />
      <GridToolbarQuickFilter />
    </GridToolbarContainer>
  );

  return (
    <div style={{ width: "100%" }}>
      <DataGrid
        apiRef={apiRef}
        rows={loading ? skeletonRows : rows}
        columns={columns.map((column) => ({
          ...column,
          flex: column.flex || 1,
          minWidth: column.minWidth || 120,
        }))}
        loading={loading}
        rowHeight={rowHeight}
        hideFooter={hideFooter}
        density="compact"
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10 },
          },
        }}
        disableRowSelectionOnClick
        onCellKeyDown={(params, event) => {
          event.stopPropagation();
        }}
        slots={{
          toolbar: showToolbar ? CustomGridToolbar : undefined,
        }}
        getRowClassName={(params) =>
          rowClassNameField && params.row?.[rowClassNameField]
            ? "modified-row"
            : ""
        }
        sx={{
          height: 600,
          borderRadius: 2,
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: "bold",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#6b7280",
            // fontWeight: 600,
          },
          "& .MuiDataGrid-virtualScroller": {
            overflowY: "auto",
          },
          "& .MuiDataGrid-virtualScroller::-webkit-scrollbar": {
            width: "8px",
          },
          "& .MuiDataGrid-virtualScroller::-webkit-scrollbar-thumb": {
            backgroundColor: "#6b7280",
            borderRadius: "4px",
          },
          "& .modified-row": {
            backgroundColor: "#D8D0ED !important",
          },
        }}
      />
    </div>
  );
};

export default GridTable;
