import "./Signup.scss";
import type { SignUpRequest } from "../../../features/auth/types/request";

import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Box,
    Paper,
    Button,
    Container,
    TextField,
    Typography,
    IconButton,
    InputAdornment,
    Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../../state/store/hook";
import { registerUser } from "../../../features/auth/action";
import { clearError } from "../../../features/auth/slice";

const validationSchema = Yup.object({
    name: Yup.string()
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name must be less than 50 characters")
        .matches(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces")
        .required("Name is required"),
    contactNumber: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Please enter a valid mobile number")
        .required("Contact number is required"),
    email: Yup.string()
        .email("Please enter a valid email address")
        .required("Email is required"),
    location: Yup.string()
        .min(2, "Location must be at least 2 characters")
        .max(100, "Location must be less than 100 characters")
        .required("Location is required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
            "Must contain uppercase, lowercase, number, and special character"
        )
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),
});

const Signup: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { error, loading } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
        dispatch(clearError());
    }, [dispatch, location.pathname]);

    const formik = useFormik<SignUpRequest>({
        initialValues: {
            appKey: import.meta.env.VITE_APP_KEY || "",
            name: "",
            contactNumber: "",
            email: "",
            location: "",
            password: "",
            confirmPassword: "",
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const result = await dispatch(registerUser(values)).unwrap();
                console.log("Registration Success", result);
                navigate("/login");
            } catch (err) {
                console.error("Registration Failed", err);
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <Paper elevation={12} className="signupContainer">
            <Typography variant="h4" textAlign="center">
                Create your account
            </Typography>

            <form onSubmit={formik.handleSubmit}>
                <Container className="signupForm" sx={{ mt: 3 }}>
                    <TextField
                        className="inputField"
                        id="name"
                        name="name"
                        label="Name"
                        placeholder="Enter your Name"
                        variant="outlined"
                        fullWidth
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                            formik.touched.name && Boolean(formik.errors.name)
                        }
                        helperText={formik.touched.name && formik.errors.name}
                    />

                    <Box className="loc-contactField">
                        <TextField
                            className="inputField"
                            sx={{ flex: 2 }}
                            id="contactNumber"
                            name="contactNumber"
                            label="Contact Number"
                            placeholder="Enter your Contact Number"
                            variant="outlined"
                            fullWidth
                            value={formik.values.contactNumber}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.contactNumber &&
                                Boolean(formik.errors.contactNumber)
                            }
                            helperText={
                                formik.touched.contactNumber &&
                                formik.errors.contactNumber
                            }
                        />

                        <TextField
                            className="inputField"
                            sx={{ flex: 1 }}
                            id="location"
                            name="location"
                            label="Location"
                            placeholder="Enter your Location"
                            variant="outlined"
                            fullWidth
                            value={formik.values.location}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.location &&
                                Boolean(formik.errors.location)
                            }
                            helperText={
                                formik.touched.location &&
                                formik.errors.location
                            }
                        />
                    </Box>

                    <TextField
                        className="inputField"
                        id="email"
                        name="email"
                        label="Email"
                        placeholder="Enter your Email Address"
                        variant="outlined"
                        type="email"
                        fullWidth
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                            formik.touched.email && Boolean(formik.errors.email)
                        }
                        helperText={formik.touched.email && formik.errors.email}
                    />

                    <Box className="passwordField">
                        <TextField
                            className="inputField"
                            id="password"
                            name="password"
                            label="Password"
                            placeholder="Enter your Password"
                            variant="outlined"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.password &&
                                Boolean(formik.errors.password)
                            }
                            helperText={
                                formik.touched.password &&
                                formik.errors.password
                            }
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            edge="end"
                                        >
                                            {showPassword ? (
                                                <VisibilityOff />
                                            ) : (
                                                <Visibility />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            className="inputField"
                            id="confirmPassword"
                            name="confirmPassword"
                            label="Confirm Password"
                            placeholder="Re-enter Password"
                            variant="outlined"
                            type={showConfirmPassword ? "text" : "password"}
                            fullWidth
                            value={formik.values.confirmPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.confirmPassword &&
                                Boolean(formik.errors.confirmPassword)
                            }
                            helperText={
                                formik.touched.confirmPassword &&
                                formik.errors.confirmPassword
                            }
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                            edge="end"
                                        >
                                            {showConfirmPassword ? (
                                                <VisibilityOff />
                                            ) : (
                                                <Visibility />
                                            )}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>
                </Container>

                <Container sx={{ mt: 3 }} className="actionBtn">
                    <Button
                        sx={{
                            borderRadius: "30px",
                            backgroundColor: "#3d3c3cff",
                        }}
                        variant="contained"
                        size="large"
                        fullWidth
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"}
                    </Button>

                    <Button
                        sx={{
                            borderRadius: "30px",
                            border: "solid 1px #000000",
                            color: "#000000",
                        }}
                        variant="outlined"
                        size="large"
                        fullWidth
                        type="button"
                    >
                        Sign Up with Google
                    </Button>
                    {error && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            {error.headers?.message}
                        </Alert>
                    )}

                    <Typography sx={{ color: "#909090ff" }} textAlign="center">
                        Already Have an Account?{" "}
                        <Link to="/login">Sign in</Link>
                    </Typography>
                </Container>
            </form>
        </Paper>
    );
};

export default Signup;
