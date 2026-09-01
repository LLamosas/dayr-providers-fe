import React from "react";
import { LogOut, FileBarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { styles } from "./styles";
import PageContainer from "../../components/PageContainer";
import useAdminProcesos from "./useAdminProcesos";
import { useAuth } from "../../context/AuthContext";
import FiltroProveedoresMultiple from "../../components/FiltroProveedoresMultiple";
import RangoFechasFiltro from "../../components/RangoFechasFiltro";
import NuevaNotaPedidoButton from "../../components/NuevaNotaPedidoButton";
import AdminProcesosTable from "../../components/AdminProcesosTable";
import ProcesoEstadoTabs from "../../components/ProcesoEstadoTabs";
import { Button } from "@/components/ui/button";

const AdminProcesos: React.FC = () => {
  const {
    procesos,
    loading,
    fetchProcesos,
    proveedores,
    setProveedores,
    estado,
    setEstado,
    fechaDesde,
    setFechaDesde,
    fechaHasta,
    setFechaHasta,
  } = useAdminProcesos();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <PageContainer>
      <header className={styles.header}>
        <div className="flex-1 min-w-0">
          <div className={styles.brandRow}>
            <span className={styles.brandBadge}>DAYR</span>
            <span className={styles.brandText}>Portal de proveedores</span>
          </div>
          <p className={styles.title}>Procesos</p>
          <p className={`${styles.note} truncate`}>{user?.email}</p>
        </div>
        <Button className={styles.logoutButton} onClick={logout}>
          <LogOut className={styles.logoutIcon} />
          Cerrar sesión
        </Button>
      </header>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-start gap-3">
          <FiltroProveedoresMultiple value={proveedores} onChange={setProveedores} />
          <RangoFechasFiltro
            fechaDesde={fechaDesde}
            fechaHasta={fechaHasta}
            onChangeDesde={setFechaDesde}
            onChangeHasta={setFechaHasta}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className={styles.matrizButton}
            onClick={() => navigate("/admin/reporte")}
          >
            <FileBarChart className={styles.matrizIcon} />
            Matriz
          </Button>
          <NuevaNotaPedidoButton
            onCreated={(procesoId) => navigate(`/admin/procesos/${procesoId}`)}
          />
        </div>
      </div>

      <div className="mt-4">
        <ProcesoEstadoTabs value={estado} onChange={setEstado} />
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <AdminProcesosTable
          procesos={procesos}
          onRefetch={fetchProcesos}
          proveedoresFiltrados={proveedores}
          estado={estado}
        />
      )}
    </PageContainer>
  );
};

export default AdminProcesos;
