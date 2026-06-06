import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  email: "",
  password: ""
};

export default function Login() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  function handleChange(event) {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(form);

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
      title="Welcome back"
      subtitle="Login to view your student pantry dashboard."
      submitLabel="Login"
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      error={error}
      mode="login"
    />
  );
}
