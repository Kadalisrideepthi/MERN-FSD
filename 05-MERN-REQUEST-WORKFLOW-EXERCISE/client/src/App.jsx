import { Navigate, Route, Routes } from "react-router";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import RoleRoute from "./components/RoleRoute";

import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import RequestsPage from "./pages/RequestsPage";
import RequestNewPage from "./pages/RequestNewPage";
import RequestDetailPage from "./pages/RequestDetailPage";
import NotAllowedPage from "./pages/NotAllowedPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />

                <Route element={<PublicOnlyRoute />}>
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/login" element={<LoginPage />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/requests" element={<RequestsPage />} />
                    <Route path="/requests/:id" element={<RequestDetailPage />} />

                    <Route element={<RoleRoute allowedRoles={["USER"]} />}>
                        <Route path="/requests/new" element={<RequestNewPage />} />
                    </Route>

                    <Route path="/not-allowed" element={<NotAllowedPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;