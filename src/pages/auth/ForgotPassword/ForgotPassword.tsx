import "./ForgotPassword.scss";
import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../../state/store/hook";
import { forgotPassword } from "../../../features/auth/action";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import { clearError } from "../../../features/auth/slice";

const ForgotPassword: React.FC = () => {
    const dispatch = useAppDispatch();
    const location = useLocation();
    const navigate = useNavigate();
    const { loading, isResetMailSent, error } = useAppSelector(
        (state) => state.auth
    );

	useEffect(() => {
        dispatch(clearError());
    }, [dispatch, location.pathname]);
    

    const formik = useFormik({
        initialValues: {
            appKey: import.meta.env.VITE_APP_KEY || "",
            email: "",
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
        }),
        onSubmit: (values) => {
            dispatch(forgotPassword(values));
        },
    });

    return (
        <Paper elevation={12} className="forgotPassContainer">
            <Container className="formContainer">
                <Box className="title">
                    <Typography variant="h4">Forgot your password?</Typography>
                    <Typography>
                        A password reset link will be sent to your email
                    </Typography>
                </Box>

                <form onSubmit={formik.handleSubmit}>
                    <Box className="formField">
                        <TextField
                            id="email"
                            name="email"
                            label="Email"
                            variant="outlined"
                            fullWidth
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.email &&
                                Boolean(formik.errors.email)
                            }
                            helperText={
                                formik.touched.email && formik.errors.email
                            }
                        />

                        <Button
                            sx={{
                                borderRadius: "30px",
                                backgroundColor: "#3d3c3cff",
                                marginTop: "20px",
                            }}
                            variant="contained"
                            size="large"
                            fullWidth
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send reset link"}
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

                        <Typography
                            sx={{ color: "#909090ff", mt: 2 }}
                            textAlign="center"
                        >
                            Remembered it? <Link to="/login">Login</Link>
                        </Typography>
                    </Box>
                </form>
            </Container>
        </Paper>
    );
};

export default ForgotPassword;
