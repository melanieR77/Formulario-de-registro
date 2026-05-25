import { useState } from "react";

export default function RegistroForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [errores, setErrores] = useState({});
  const [registrado, setRegistrado] = useState(false);

  const validarCampo = (name, value) => {
    switch (name) {
      case "nombre":
        if (!value.trim()) return "El nombre de usuario es requerido.";
        if (value.trim().length < 3) return "Debe tener al menos 3 caracteres.";
        if (!/^[a-zA-Z0-9_]+$/.test(value)) return "Solo letras, números y guion bajo.";
        return "";
      case "email":
        if (!value.trim()) return "El correo electrónico es requerido.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Ingresa un correo válido.";
        return "";
      case "password":
        if (!value) return "La contraseña es requerida.";
        if (value.length < 8) return "Mínimo 8 caracteres.";
        if (!/[A-Z]/.test(value)) return "Debe incluir al menos una mayúscula.";
        if (!/[0-9]/.test(value)) return "Debe incluir al menos un número.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: validarCampo(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = {
      nombre: validarCampo("nombre", formData.nombre),
      email: validarCampo("email", formData.email),
      password: validarCampo("password", formData.password),
    };
    setErrores(nuevosErrores);
    if (Object.values(nuevosErrores).some((err) => err)) return;
    setRegistrado(true);
  };

  const formularioValido =
    formData.nombre.trim() &&
    formData.email.trim() &&
    formData.password &&
    !Object.values(errores).some((e) => e);

  const fortalezaPassword = () => {
    const p = formData.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^a-zA-Z0-9]/.test(p)) score++;
    return score;
  };

  const nivelFortaleza = fortalezaPassword();
  const coloresFortaleza = ["", "bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-emerald-500"];
  const textosFortaleza = ["", "Débil", "Regular", "Buena", "Fuerte"];

  if (registrado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="relative mx-auto w-24 h-24 mb-8">
            <div className="absolute inset-0 rounded-full bg-violet-500/20 animate-ping" />
            <div className="relative w-24 h-24 rounded-full bg-violet-500/10 border border-violet-400/40 flex items-center justify-center">
              <svg className="w-12 h-12 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-violet-400 mb-3">Registro exitoso</p>
          <h2 className="text-3xl font-light text-white mb-2 tracking-tight">
            ¡Bienvenido,
          </h2>
          <h2 className="text-3xl font-semibold text-violet-300 mb-6 tracking-tight">
            {formData.nombre}!
          </h2>
          <p className="text-slate-400 text-sm mb-10">
            Tu cuenta ha sido creada. Ya puedes comenzar a explorar la tienda.
          </p>
          <button
            onClick={() => { setRegistrado(false); setFormData({ nombre: "", email: "", password: "" }); setErrores({}); }}
            className="text-xs uppercase tracking-widest text-slate-400 border border-slate-700 px-8 py-3 hover:border-violet-500 hover:text-violet-300 transition-all duration-300"
          >
            Volver al registro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="text-xs uppercase tracking-widest text-violet-400">Nueva cuenta</span>
          </div>
          <h1 className="text-4xl font-light text-white tracking-tight mb-2">
            Crea tu cuenta
          </h1>
          <p className="text-slate-500 text-sm">
            Únete y empieza a comprar hoy mismo
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-8 shadow-2xl shadow-violet-950/50">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Nombre */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">
                Nombre de usuario
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  name="nombre"
                  type="text"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="ej. carlos_design"
                  className={`w-full bg-slate-800/60 border rounded-lg pl-9 pr-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-all duration-200 ${
                    errores.nombre
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-slate-700 focus:border-violet-500"
                  }`}
                />
              </div>
              {errores.nombre && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {errores.nombre}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">
                Correo electrónico
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@correo.com"
                  className={`w-full bg-slate-800/60 border rounded-lg pl-9 pr-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-all duration-200 ${
                    errores.email
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-slate-700 focus:border-violet-500"
                  }`}
                />
              </div>
              {errores.email && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {errores.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mín. 8 caracteres"
                  className={`w-full bg-slate-800/60 border rounded-lg pl-9 pr-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-all duration-200 ${
                    errores.password
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-slate-700 focus:border-violet-500"
                  }`}
                />
              </div>

              {/* Barra de fortaleza */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          n <= nivelFortaleza ? coloresFortaleza[nivelFortaleza] : "bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs ${coloresFortaleza[nivelFortaleza].replace("bg-", "text-")}`}>
                    Contraseña: {textosFortaleza[nivelFortaleza]}
                  </p>
                </div>
              )}

              {errores.password && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  {errores.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!formularioValido}
              className={`w-full py-3.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 mt-2 ${
                formularioValido
                  ? "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/50 cursor-pointer"
                  : "bg-slate-800 text-slate-600 cursor-not-allowed"
              }`}
            >
              Crear cuenta
            </button>
          </form>

          <p className="text-center text-xs text-slate-600 mt-6">
            ¿Ya tienes cuenta?{" "}
            <span className="text-violet-400 hover:text-violet-300 cursor-pointer transition-colors">
              Inicia sesión
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
