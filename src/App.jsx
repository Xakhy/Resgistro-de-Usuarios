import { useState } from "react";
import { useUsers } from "./users/useUsers";
import "./styles.css";

const initialForm = {
  nombre: "",
  email: "",
  password: "",
  confirmPassword: "",
  edad: "",
  terms: false,
};

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [touched, setTouched] = useState({});
  const { users, addUser, deleteUser, updateUser } = useUsers();
  const [editId, setEditId] = useState(null);

  const validators = {
    nombre: (v) => (v.trim().length >= 3 ? "" : "Mínimo 3 caracteres"),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Correo inválido"),
    password: (v) => (v.length >= 6 ? "" : "Mínimo 6 caracteres"),
    confirmPassword: (v) =>
      v === form.password ? "" : "Las contraseñas no coinciden",
    edad: (v) => {
      const n = Number(v);
      if (!v) return "Ingresa tu edad";
      if (n < 18) return "Debes ser mayor de 18 años";
      if (n > 90) return "Edad inválida (máx.90)";
      return "";
    },
    terms: (v) => (v ? "" : "Debes aceptar los términos"),
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    const updated = { ...form, [name]: newValue };
    setForm(updated);
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name]?.(newValue) }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name]?.(form[name]) }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(validators).forEach((k) => {
      newErrors[k] = validators[k](form[k]);
    });
    setErrors(newErrors);
    return Object.values(newErrors).every((e) => !e);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allTouched = Object.keys(validators).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {}
    );
    setTouched(allTouched);

    if (!validateAll()) return;

    const userData = {
      nombre: form.nombre,
      email: form.email,
      edad: form.edad,
    };

    if (editId) {
      updateUser(editId, userData);
      setEditId(null);
    } else {
      addUser(userData);
    }

    setForm(initialForm);
    setTouched({});
  };

  const getStrength = (pw) => {
    let s = 0;
    if (pw.length >= 6) s++;
    if (pw.length >= 10) s++;
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const strength = getStrength(form.password);
  const pwLen = form.password.length;

  const inputClass = (name) => {
    if (touched[name] && errors[name]) return "input-field error";
    if (touched[name] && !errors[name]) return "input-field valid";
    return "input-field";
  };

  return (
    <div className="page">
      <div className="outer">
        <div className="card">
          <div className="top-accent" />
          <h2>Registro de usuario</h2>
          <p className="subtitle">Crea tu cuenta para acceder a la plataforma</p>

          <form onSubmit={handleSubmit} noValidate>
            {/* Nombre */}
            <div className="field">
              <label htmlFor="nombre">Nombre completo</label>
              <div className="in-wrap">
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Ej. María García"
                  value={form.nombre}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("nombre")}
                  autoComplete="off"
                />
                <span className="ico">◎</span>
              </div>
              <span className={`err-msg ${touched.nombre && errors.nombre ? "show" : ""}`}>
                {errors.nombre}
              </span>
            </div>

            {/* Email */}
            <div className="field">
              <label htmlFor="email">Correo electrónico</label>
              <div className="in-wrap">
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("email")}
                  autoComplete="off"
                />
                <span className="ico">@</span>
              </div>
              <span className={`err-msg ${touched.email && errors.email ? "show" : ""}`}>
                {errors.email}
              </span>
            </div>

            {/* Contraseña */}
            <div className="field">
              <div className="pass-top">
                <label htmlFor="password">Contraseña</label>
                <span className={`char-counter ${pwLen >= 6 ? "ok" : pwLen > 0 ? "mid" : ""}`}>
                  {pwLen} / 6 mín
                </span>
              </div>
              <div className="in-wrap">
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("password")}
                />
                <span className="ico">✶</span>
              </div>
              <div className="strength-bar">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className={i <= strength ? `l${strength}` : ""} />
                ))}
              </div>
              <span className={`err-msg ${touched.password && errors.password ? "show" : ""}`}>
                {errors.password}
              </span>
            </div>

            {/* Confirmar contraseña */}
            <div className="field">
              <label htmlFor="confirmPassword">Confirmar contraseña</label>
              <div className="in-wrap">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Repite tu contraseña"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("confirmPassword")}
                />
                <span className="ico">✶</span>
              </div>
              <span className={`err-msg ${touched.confirmPassword && errors.confirmPassword ? "show" : ""}`}>
                {errors.confirmPassword}
              </span>
            </div>

            {/* Edad */}
            <div className="field">
              <label htmlFor="edad">Edad</label>
              <div className="in-wrap">
                <input
                  id="edad"
                  name="edad"
                  type="number"
                  placeholder="Entre 18 y 90"
                  min="18"
                  max="90"
                  value={form.edad}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("edad")}
                />
                <span className="ico">#</span>
              </div>
              <span className={`err-msg ${touched.edad && errors.edad ? "show" : ""}`}>
                {errors.edad}
              </span>
            </div>

            <hr className="divider" />

            {/* Términos */}
            <label className="check-row" htmlFor="terms">
              <input
                type="checkbox"
                id="terms"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <div className={`cb-box ${form.terms ? "on" : ""}`}>✓</div>
              <span className="cb-text">
                Acepto los <a href="#">términos y condiciones</a>
              </span>
            </label>
            <span
              className={`err-msg ${touched.terms && errors.terms ? "show" : ""}`}
              style={{ marginBottom: "12px", display: "block" }}
            >
              {errors.terms}
            </span>

            <button type="submit" className="submit-btn">
              {editId ? "Guardar cambios" : "Crear cuenta →"}
            </button>
          </form>
        </div>

        <div className="users">
          <h3>Usuarios registrados</h3>

          {users.length === 0 ? (
            <p>No hay usuarios aún 😴</p>
          ) : (
            users.map((u) => (
              <div className="user-card" key={u.id}>
                <p>
                  <b>{u.nombre}</b>
                </p>
                <p>{u.email}</p>
                <p>{u.edad} años</p>

                <div className="actions">
                  <button onClick={() => deleteUser(u.id)}>Eliminar</button>
                  <button
                    onClick={() => {
                      setEditId(u.id);
                      setForm({
                        nombre: u.nombre,
                        email: u.email,
                        password: "",
                        confirmPassword: "",
                        edad: u.edad,
                        terms: false,
                      });
                    }}
                  >
                    Editar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}