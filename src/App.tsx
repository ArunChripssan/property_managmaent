import "./assets/styles/main.scss";

import store from "./state/store/store";
import Login from "./pages/auth/Login/Login";
import Signup from "./pages/auth/Signup/Signup";
import Properties from "./pages/Properties/Properties";
import AuthLayout from "./layouts/AuthLayout/AuthLayout";
import UserProfile from "./pages/UserProfile/UserProfile";
import MasterLayout from "./layouts/MasterLayout/MasterLayout";
import ForgotPassword from "./pages/auth/ForgotPassword/ForgotPassword";
import IndividualProperty from "./pages/IndividualProperties/IndividualProperty";

import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CssBaseline from "@mui/material/CssBaseline";
import MyRental from "./pages/MyRental/MyRental";
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import ResetPassword from "./pages/auth/ResetPassword/ResetPassword";

function App() {
    return (
        <Provider store={store}>
            <CssBaseline />
            <Router>
                <Routes>
                    <Route element={<AuthLayout />}>
                        <Route
                            path="login"
                            element={
                                <GuestRoute>
                                    <Login />
                                </GuestRoute>
                            }
                        />
                        <Route
                            path="signup"
                            element={
                                <GuestRoute>
                                    <Signup />
                                </GuestRoute>
                            }
                        />
                        <Route
                            path="forgotpassword"
                            element={
                                <GuestRoute>
                                    <ForgotPassword />
                                </GuestRoute>
                            }
                        />
                        <Route
                            path="resetPassword"
                            element={
                                <GuestRoute>
                                    <ResetPassword />
                                </GuestRoute>
                            }
                        />
                    </Route>

                    <Route element={<MasterLayout />}>
                        <Route index element={<Properties />} />
                        <Route
                            path="property/:id"
                            element={<IndividualProperty />}
                        />
                        <Route
                            path="profile"
                            element={
                                <ProtectedRoute>
                                    <UserProfile />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="myRental"
                            element={
                                <ProtectedRoute>
                                    <MyRental />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Routes>
            </Router>
        </Provider>
    );
}

export default App;
