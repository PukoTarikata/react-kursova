import { Link } from "react-router-dom";

export default function AuthForm({
  title,
  subtitle,
  submitLabel,
  form,
  onChange,
  onSubmit,
  error,
  mode
}) {
  const isRegister = mode === "register";

  return (
    <section className="auth-layout">
      <div className="auth-copy">
        <p className="eyebrow">React Course Project</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <form className="auth-card" onSubmit={onSubmit}>
        {error && <div className="form-error">{error}</div>}

        {isRegister && (
          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Maria Ivanova"
              minLength="2"
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="student@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="At least 6 characters"
            minLength="6"
            required
          />
        </label>

        <button className="button primary full-width" type="submit">
          {submitLabel}
        </button>

        {isRegister ? (
          <p className="form-switch">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        ) : (
          <p className="form-switch">
            New to the app? <Link to="/register">Create account</Link>
          </p>
        )}
      </form>
    </section>
  );
}
