import "./Login.scss";
import React, { useEffect, useState } from "react";
import {
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    IconButton,
    InputAdornment,
    Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import type LoginFormValues from "../../../interface/LoginFormTypes";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../state/store/hook";
import { loginUser } from "../../../features/auth/action";
import { clearError } from "../../../features/auth/slice";

const validationSchema = Yup.object({
    email: Yup.string()
        .email("Enter a valid Email")
        .required("Email is required"),
    password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
            "Must contain uppercase, lowercase, number, and special character"
        ),
});

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { loading, isResetMailSent, error } = useAppSelector(
        (state) => state.auth
    );

	useEffect(() => {
        dispatch(clearError());
    }, [dispatch, location.pathname]);

    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                const payload = {
                    ...values,
                    appKey: import.meta.env.VITE_APP_KEY || "",
                };
                await dispatch(loginUser(payload)).unwrap();
                navigate("/");
            } catch (error) {
                console.error("Login error:", error);
            }
        },
    });

    return (
        <Paper elevation={12} className="loginContainer">
            <Typography variant="h4" textAlign="center">
                Welcome Back!
            </Typography>
            <form onSubmit={formik.handleSubmit}>
                <Container className="loginForm" sx={{ mt: 3 }}>
                    <TextField
                        id="email"
                        name="email"
                        label="Email"
                        placeholder="Enter your Email"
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
                    <TextField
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
                            formik.touched.password && formik.errors.password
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
                    <Typography textAlign={"end"}>
                        <Link to="/forgotpassword" tabIndex={0}>
                            Forgot Password?
                        </Link>
                    </Typography>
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
                        {loading ? "Logging in..." : "Log In"}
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
                        Sign In with Google
                    </Button>
                    {isResetMailSent && (
                        <Alert severity="success">
                            Reset link sent! Check your email.
                        </Alert>
                    )}
                    {error && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            {error.headers?.message}
                        </Alert>
                    )}
                    <Typography sx={{ color: "#909090ff" }} textAlign="center">
                        Don't Have an Account?{" "}
                        <Link to="/signup" tabIndex={0}>
                            Sign Up
                        </Link>
                    </Typography>
                </Container>
            </form>
        </Paper>
    );
};

export default Login;
