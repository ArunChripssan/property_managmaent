import "./ResetPassword.scss";

import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppDispatch } from "../../../state/store/hook";
import { resetPassword } from "../../../features/auth/action";
import { clearError } from "../../../features/auth/slice";
import { useLocation } from "react-router-dom";

const validationSchema = Yup.object({
    newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords must match")
        .required("Confirm password is required"),
});

const ResetPassword: React.FC = () => {
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const dispatch = useAppDispatch();
    const location = useLocation();

    useEffect(() => {
        dispatch(clearError());
    }, [dispatch, location.pathname]);

    const formik = useFormik({
        initialValues: {
            token: "",
            newPassword: "",
            confirmPassword: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                await dispatch(resetPassword(values)).unwrap();
                alert("Password reset successful!");
            } catch (err: any) {
                alert(err || "Failed to reset password");
            }
        },
    });

    return (
        <Paper elevation={12} className="resetPassContainer">
            <Container className="formContainer">
                <Box className="title">
                    <Typography variant="h4" textAlign="center">
                        Reset password
                    </Typography>
                    <p className="resetPass-description">
                        Please enter your new password
                    </p>
                </Box>

                <form onSubmit={formik.handleSubmit}>
                    <Box className="formField">
                        <TextField
                            id="new-password"
                            name="newPassword"
                            label="New Password"
                            type={showNewPassword ? "text" : "password"}
                            fullWidth
                            margin="normal"
                            value={formik.values.newPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.newPassword &&
                                Boolean(formik.errors.newPassword)
                            }
                            helperText={
                                formik.touched.newPassword &&
                                formik.errors.newPassword
                            }
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() =>
                                                setShowNewPassword(
                                                    !showNewPassword
                                                )
                                            }
                                            edge="end"
                                        >
                                            {showNewPassword ? (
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
                            id="confirm-password"
                            name="confirmPassword"
                            label="Re-enter Password"
                            type={showConfirmPassword ? "text" : "password"}
                            fullWidth
                            margin="normal"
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

                        <Button
                            type="submit"
                            sx={{
                                mt: 2,
                                borderRadius: "30px",
                                backgroundColor: "#3d3c3cff",
                            }}
                            variant="contained"
                            size="large"
                            fullWidth
                            disabled={formik.isSubmitting}
                        >
                            {formik.isSubmitting ? "Resetting..." : "Reset"}
                        </Button>
                    </Box>
                </form>
            </Container>
        </Paper>
    );
};

export default ResetPassword;
