import React from "react";
import { ArrowLeft, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { styles } from "./styles";
import PageContainer from "../../components/PageContainer";
import useAdminReporte from "./useAdminReporte";
import { useAuth } from "../../context/AuthContext";
import FiltroProveedor from "../../components/FiltroProveedor";
import ProcesoEstadoTabs from "../../components/ProcesoEstadoTabs";
import ProcesoMatrizTable from "../../components/ProcesoMatrizTable";
import { Button } from "@/components/ui/button";

const AdminReporte: React.FC = () => {
  const {
    procesos,
    loading,
    fetchProcesos,
    proveedor,
    setProveedor,
    estado,
    setEstado,
  } = useAdminReporte();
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
          <p className={styles.title}>Reporte</p>
          <p className={`${styles.note} truncate`}>{user?.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className={styles.volverButton}
            onClick={() => navigate("/admin/procesos")}
          >
            <ArrowLeft className={styles.volverIcon} />
            Volver
          </Button>
          <Button className={styles.logoutButton} onClick={logout}>
            <LogOut className={styles.logoutIcon} />
            Cerrar sesión
          </Button>
        </div>
      </header>

      <div className="mt-4">
        <FiltroProveedor value={proveedor} onChange={setProveedor} />
      </div>

      <div className="mt-4">
        <ProcesoEstadoTabs value={estado} onChange={setEstado} />
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <ProcesoMatrizTable procesos={procesos} onRefetch={fetchProcesos} />
      )}
    </PageContainer>
  );
};

export default AdminReporte;
