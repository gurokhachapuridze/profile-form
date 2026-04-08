"use client";
import {useForm, Controller} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import { useQuery } from "@tanstack/react-query";
import { Snackbar, TextField } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import { useState } from "react";


import { Button } from "../Button"; 
import {Typography} from "../Typography";    
import { fetchCountries } from "@/services/countries";
import { profileSchema, ProfileFormValues } from "../../schemas/profileSchema";


const ProfileForm = () => {
    const [successOpen, setSuccessOpen] = useState(false);

    const { control, handleSubmit, reset, formState: {errors} } = useForm<ProfileFormValues>({
        resolver: yupResolver(profileSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            country: "",
        }
    })

    const { data: countries, isLoading: countriesLoading, isError: countriesError } = useQuery({
        queryKey: ["countries"],
        queryFn: fetchCountries,
    })

    const onSubmit = (data: ProfileFormValues) => {
       setSuccessOpen(true);
       reset();
    }

    return (
        <Box
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            
            component="form"
            sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>test
            <Typography size="h4" weight="semi-bold" gutterBottom>
                Profile Form
            </Typography>   

            <Controller name="firstName" control={control} render={({ field }) => (
                <TextField
                    {...field}
                    label="First Name"
                    error={!!errors.firstName}
                    helperText={errors.firstName ? errors.firstName.message : ""}
                />
            )} />

            <Controller name="lastName" control={control} render={({ field }) => (
                <TextField
                    {...field}
                    label="Last Name"
                    error={!!errors.lastName}
                    helperText={errors.lastName ? errors.lastName.message : ""}
                />
            )} />

            <Controller name="email" control={control} render={({ field }) => (
                <TextField
                    {...field}
                    label="Email"
                    error={!!errors.email}
                    helperText={errors.email ? errors.email.message : ""}
                />
            )} />

            <Controller name="country" control={control} render={({ field }) => (
                <TextField
                    {...field}
                    select
                    label="Country"
                    error={!!errors.country}
                    helperText={errors.country ? errors.country.message : ""}
                >
                    {countries?.map((country) => (
                        <MenuItem key={country.code} value={country.code}>
                            {country.label}
                        </MenuItem>
                    ))}
                </TextField>
            )}
            />
            <Box sx={{display: "flex", justifyContent: "center", mt: 2}}>
                <Button type="button" variant="primary" color="primary" onClick={() => reset()}>
                    Reset
                </Button>   

                <Button type="submit" variant="primary" color="primary" sx={{ mt: 2 }}>
                    Submit
                </Button>
                </Box>
                <Snackbar
                    open={successOpen}
                    autoHideDuration={6000}
                    onClose={() => setSuccessOpen(false)}
                >
                    <Alert onClose={() => setSuccessOpen(false)} severity="success">
                        Profile updated successfully!
                    </Alert>
                </Snackbar>
            </Box>
    )
}



export default ProfileForm;