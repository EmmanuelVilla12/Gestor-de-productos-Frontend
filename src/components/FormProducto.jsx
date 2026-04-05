import { useEffect, useState } from "react";
import { getCategorias } from "../api";

const EMPTY = { nombre: "", precio: "", descripcion: "", id_categoria: "" };

function validate(form) {
  const e = {};
  if (!form.nombre.trim())          e.nombre      = "El nombre es obligatorio.";
  if (!form.precio || Number(form.precio) <= 0) e.precio = "Ingresá un precio válido.";
  if (!form.id_categoria)           e.id_categoria = "Seleccioná una categoría.";
  return e;
}

export default function FormProducto({ onSubmit, productoEdit, onCancelEdit }) {
  const [form,      setForm]      = useState(EMPTY);
  const [errors,    setErrors]    = useState({});
  const [categorias, setCategorias] = useState([]);
  const [loadingCats,    setLoadingCats]    = useState(true);
  const [loadingSubmit,  setLoadingSubmit]  = useState(false);
  const [submitError,    setSubmitError]    = useState("");
  const isEditing = Boolean(productoEdit);

  useEffect(() => {
    (async () => {
      try {
        const res = await getCategorias();
        setCategorias(res.data.data);
      } finally { setLoadingCats(false); }
    })();
  }, []);

  useEffect(() => {
    if (productoEdit) {
      setForm({
        nombre:       productoEdit.nombre       ?? "",
        precio:       productoEdit.precio       ?? "",
        descripcion:  productoEdit.descripcion  ?? "",
        id_categoria: productoEdit.id_categoria ?? "",
      });
      setErrors({}); setSubmitError("");
    } else { setForm(EMPTY); }
  }, [productoEdit]);

  const set = field => e => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(err => ({ ...err, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoadingSubmit(true); setSubmitError("");
    try {
      await onSubmit({ ...form, precio: Number(form.precio) });
      setForm(EMPTY); setErrors({});
    } catch { setSubmitError("Error al guardar. Intentá de nuevo."); }
    finally  { setLoadingSubmit(false); }
  };

  const handleCancel = () => { setForm(EMPTY); setErrors({}); setSubmitError(""); onCancelEdit?.(); };

  const inputCls = field =>
    `g-input${errors[field] ? " error" : ""}`;

  return (
    <div className={`g-panel ${isEditing ? "active" : ""}`}>

      {/* Header */}
      <div className={`g-panel-header ${isEditing ? "editing" : ""}`}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontFamily:"'Cinzel',serif", fontSize:14, color:"var(--gold-warm)" }}>
            {isEditing ? "✎" : "✦"}
          </span>
          <span className="font-display" style={{ fontSize:12, letterSpacing:"0.12em",
            textTransform:"uppercase", color:"var(--text-body)" }}>
            {isEditing ? "Editar producto" : "Nuevo producto"}
          </span>
        </div>
        {isEditing && <span className="g-badge g-badge-edit">Editando</span>}
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="g-panel-body">

        {/* Nombre */}
        <div>
          <label className="g-label">Nombre</label>
          <input type="text" value={form.nombre} onChange={set("nombre")}
            placeholder="Ej: Teclado mecánico" disabled={loadingSubmit}
            className={inputCls("nombre")} />
          {errors.nombre && <p className="g-error">⚠ {errors.nombre}</p>}
        </div>

        {/* Precio */}
        <div>
          <label className="g-label">Precio</label>
          <div className="g-input-prefix">
            <span className="prefix">$</span>
            <input type="number" min="0" step="0.01" value={form.precio}
              onChange={set("precio")} placeholder="0.00"
              disabled={loadingSubmit} className={inputCls("precio")} />
          </div>
          {errors.precio && <p className="g-error">⚠ {errors.precio}</p>}
        </div>

        {/* Descripción */}
        <div>
          <label className="g-label">Descripción <span style={{ opacity:.5, fontStyle:"italic" }}>(opcional)</span></label>
          <textarea value={form.descripcion} onChange={set("descripcion")} rows={2}
            placeholder="Breve descripción del producto…"
            disabled={loadingSubmit}
            className="g-input" style={{ resize:"none" }} />
        </div>

        {/* Categoría */}
        <div>
          <label className="g-label">Categoría</label>
          <select value={form.id_categoria} onChange={set("id_categoria")}
            disabled={loadingSubmit || loadingCats}
            className={`${inputCls("id_categoria")} g-input`}
            style={{ cursor:"pointer" }}>
            <option value="">
              {loadingCats ? "Cargando…" : "Seleccioná una categoría"}
            </option>
            {categorias.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
          {errors.id_categoria && <p className="g-error">⚠ {errors.id_categoria}</p>}
        </div>

        {submitError && <p className="g-error">⚠ {submitError}</p>}

        {/* Botones */}
        <div style={{ display:"flex", gap:8 }}>
          {isEditing && (
            <button type="button" className="g-btn g-btn-ghost" style={{ flex:1 }}
              onClick={handleCancel} disabled={loadingSubmit}>
              Cancelar
            </button>
          )}
          <button type="submit" className="g-btn g-btn-primary"
            style={{ flex:1 }} disabled={loadingSubmit}>
            {loadingSubmit
              ? <><div className="g-spinner" /> Guardando…</>
              : isEditing ? "Actualizar" : "Agregar producto"}
          </button>
        </div>
      </form>
    </div>
  );
}