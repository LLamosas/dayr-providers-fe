import React from "react";
import { useParams } from "react-router-dom";
import ProcesoDetalle from "../../components/ProcesoDetalle";

const ProcesoDetallePage: React.FC = () => {
  const { id } = useParams();
  if (!id) return <div>ID no proporcionado</div>;
  return <ProcesoDetalle id={id} modoAdmin={false} />;
};

export default ProcesoDetallePage;
