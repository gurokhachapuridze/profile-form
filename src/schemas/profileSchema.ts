import * as yup from "yup";
export const profileSchema = yup.object({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    age: yup.number().min(0).required("Age is required"),
    country: yup.string().required("Country is required"),
});

export type ProfileFormValues = yup.InferType<typeof profileSchema>;