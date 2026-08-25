import React from "react";
import { LogOut } from "lucide-react";
import { styles } from "./styles";
import PageContainer from "../../components/PageContainer";
import useAdminProcesos from "./useAdminProcesos";
import { useAuth } from "../../context/AuthContext";
import FiltroProveedor from "../../components/FiltroProveedor";
import AdminProcesosTable from "../../components/AdminProcesosTable";
import { Button } from "@/components/ui/button";

const AdminProcesos: React.FC = () => {
  const { procesos, loading, fetchProcesos, proveedor, setProveedor } =
    useAdminProcesos();
  const { user, logout } = useAuth();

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

      <div className="mt-4">
        <FiltroProveedor value={proveedor} onChange={setProveedor} />
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <AdminProcesosTable
          procesos={procesos}
          onRefetch={fetchProcesos}
          proveedorFiltrado={proveedor}
        />
      )}
    </PageContainer>
  );
};

export default AdminProcesos;
