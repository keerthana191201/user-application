import * as Yup from "yup";
import { userFormFields } from "../config/userFormConfig";

export const generateValidationSchema = () => {
  const schema = {};

  userFormFields.forEach((field) => {
    let validator = Yup.string();

    if (field.required) {
      validator = validator.required(`${field.label} is required`);
    }

    if (field.type === "email") {
      validator = validator.email("Invalid email format");
    }

    schema[field.name] = validator;
  });

  return Yup.object().shape(schema);
};
