import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Procesos from "./pages/Procesos";
import AdminProcesos from "./pages/AdminProcesos";
import AdminReporte from "./pages/AdminReporte";
import ProcesoDetallePage from "./pages/ProcesoDetalle";
import AdminProcesoDetallePage from "./pages/AdminProcesoDetalle";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/procesos"
        element={
          <ProtectedRoute requiredRole="PROVEEDOR">
            <Procesos />
          </ProtectedRoute>
        }
      />
      <Route
        path="/procesos/:id"
        element={
          <ProtectedRoute requiredRole="PROVEEDOR">
            <ProcesoDetallePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/procesos"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <AdminProcesos />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/procesos/:id"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <AdminProcesoDetallePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reporte"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <AdminReporte />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
