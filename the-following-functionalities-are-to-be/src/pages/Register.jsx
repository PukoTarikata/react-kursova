import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  name: "",
  email: "",
  password: ""
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  function handleChange(event) {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = register(form);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/dashboard");
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthForm
      title="Create your account"
      subtitle="Register once and continue to the protected dashboard."
      submitLabel="Register"
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      error={error}
      mode="register"
    />
  );
}
