import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { styles } from "./styles";
import useLogin from "./useLogin";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@/components/ui/button";

const Login: React.FC = () => {
  const { email, password, setEmail, setPassword, submitting, handleSubmit } =
    useLogin();
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      if ((user as any).rol === "ADMIN") navigate("/admin/procesos");
      else navigate("/procesos");
    }
  }, [user, loading, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Just trigger login; navigation will happen when `user` updates in context
    await handleSubmit();
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.accentBar} />
        <div className={styles.body}>
          <div className={styles.brandBadge}>
            <span className={styles.brandBadgeText}>DAYR</span>
          </div>
          <div className={styles.tagline}>
            LA CALIDAD... NUESTRO COMPROMISO
          </div>

          <p className={styles.title}>Portal de proveedores</p>
          <p className={styles.subtitle}>Ingresa con tus credenciales</p>

          <form onSubmit={onSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                Correo electrónico
              </label>
              <input
                id="email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
              />
            </div>

            <Button
              className={styles.submitButton}
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Ingresando..." : "Entrar"}
            </Button>
          </form>

          <p className={styles.footer}>
            ¿Problemas para ingresar? Contacta a DAYR
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
