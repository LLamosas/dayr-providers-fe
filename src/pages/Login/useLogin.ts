import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function useLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await login(email, password);
      return true;
    } catch (err) {
      // TODO: show error
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return { email, password, setEmail, setPassword, submitting, handleSubmit };
}
