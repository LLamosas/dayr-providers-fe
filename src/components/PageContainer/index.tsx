import React from "react";
import { styles } from "./styles";

interface Props {
  children: React.ReactNode;
}

const PageContainer: React.FC<Props> = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};

export default PageContainer;
