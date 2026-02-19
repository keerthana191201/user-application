import {
  TextField,
  Button,
  Grid,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userFormFields } from "../config/userFormConfig";
import { generateValidationSchema } from "../validation/userValidation";

const UserForm = ({ onSubmit, defaultValues }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(generateValidationSchema()),
  });

  return (
  <Box>
    <form id="user-form" onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        {userFormFields.map((field) => (
          <Grid item xs={12} sm={6} key={field.name}>
            <TextField
              fullWidth
              size="small"
              label={
                <>
                  {field.label}
                  {field.required && (
                    <span style={{ color: "red" }}> *</span>
                  )}
                </>
              }
              type={field.type}
              variant="outlined"
              {...register(field.name)}
              error={!!errors[field.name]}
              helperText={errors[field.name]?.message}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
              }}
            />
          </Grid>
        ))}
      </Grid>
    </form>
  </Box>
);

};

export default UserForm;

