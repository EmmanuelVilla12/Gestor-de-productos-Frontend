import { useState, useEffect } from "react";

export default function FormCategoria({ onSubmit, categoriaEdit, onCancelEdit }) {
  const [nombre,  setNombre]  = useState("");
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(categoriaEdit);

  useEffect(() => {
    if (categoriaEdit) { setNombre(categoriaEdit.nombre); setError(""); }
    else setNombre("");
  }, [categoriaEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) { setError("El nombre es obligatorio."); return; }
    setLoading(true); setError("");
    try {
      await onSubmit({ nombre: nombre.trim() });
      setNombre("");
    } catch { setError("Error al guardar. Intentá de nuevo."); }
    finally { setLoading(false); }
  };

  const handleCancel = () => { setNombre(""); setError(""); onCancelEdit?.(); };

  return (
    <div className={`g-panel ${isEditing ? "active" : ""}`}>

      {/* Header */}
      <div className={`g-panel-header ${isEditing ? "editing" : ""}`}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontFamily:"'Cinzel',serif", fontSize:14, color:"var(--gold-warm)" }}>
            {isEditing ? "✎" : "◈"}
          </span>
          <span className="font-display" style={{ fontSize:12, letterSpacing:"0.12em",
            textTransform:"uppercase", color:"var(--text-body)" }}>
            {isEditing ? "Editar categoría" : "Nueva categoría"}
          </span>
        </div>
        {isEditing && <span className="g-badge g-badge-edit">Editando</span>}
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="g-panel-body">
        <div>
          <label className="g-label">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={e => { setNombre(e.target.value); setError(""); }}
            placeholder="Ej: Electrónica, Ropa…"
            disabled={loading}
            className={`g-input ${error ? "error" : ""}`}
          />
          {error && <p className="g-error">⚠ {error}</p>}
        </div>

        <div style={{ display:"flex", gap:8 }}>
          {isEditing && (
            <button type="button" className="g-btn g-btn-ghost" style={{ flex:1 }}
              onClick={handleCancel} disabled={loading}>
              Cancelar
            </button>
          )}
          <button type="submit" className="g-btn g-btn-primary"
            style={{ flex:1 }} disabled={loading || !nombre.trim()}>
            {loading
              ? <><div className="g-spinner" /> Guardando…</>
              : isEditing ? "Actualizar" : "Agregar"}
          </button>
        </div>
      </form>
    </div>
  );
}