import React from "react";
import { LogOut } from "lucide-react";
import { styles } from "./styles";
import PageContainer from "../../components/PageContainer";
import useProcesos from "./useProcesos";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@/components/ui/button";
import ProcesosTable from "../../components/ProcesosTable";
import ProcesoEstadoTabs from "../../components/ProcesoEstadoTabs";

const Procesos: React.FC = () => {
  const { procesos, loading, error, estado, setEstado, refetch } =
    useProcesos();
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
          <p className={`${styles.subtitle} truncate`}>
            {user?.proveedor?.razonSocial ?? user?.email}
          </p>
        </div>
        <Button className={styles.logoutButton} onClick={logout}>
          <LogOut className={styles.logoutIcon} />
          Cerrar sesión
        </Button>
      </header>

      {/* Upload button moved into the table header for layout consistency */}

      <ProcesoEstadoTabs value={estado} onChange={setEstado} />

      {error && <p className={styles.error}>{error}</p>}

      {loading ? (
        <div className={styles.spinnerWrapper}>
          <div className={styles.spinner} />
        </div>
      ) : (
        <ProcesosTable procesos={procesos} onRefetch={refetch} estado={estado} />
      )}
    </PageContainer>
  );
};

export default Procesos;
