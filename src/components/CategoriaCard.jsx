export default function CategoriaCard({ categoria, onEdit, onDelete, isEditing }) {
  const inicial = categoria.nombre?.charAt(0).toUpperCase() ?? "?";

  return (
    <div className={`g-card ${isEditing ? "active" : ""}`}
      style={{ padding:"12px 16px", display:"flex", alignItems:"center",
        justifyContent:"space-between", gap:12 }}>

      {/* Info */}
      <div style={{ display:"flex", alignItems:"center", gap:12, minWidth:0 }}>
        <div className="g-avatar">{inicial}</div>
        <div style={{ minWidth:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
            <span className="font-display" style={{ fontSize:13, color:"var(--text-warm)",
              letterSpacing:"0.06em", fontWeight:500 }}>
              {categoria.nombre}
            </span>
            {isEditing && (
              <span style={{ fontSize:11, color:"var(--gold-mid)",
                fontStyle:"italic", fontFamily:"'Cormorant Garamond',serif" }}>
                editando…
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div style={{ display:"flex", gap:4, flexShrink:0 }}>
        <button className="g-icon-btn edit" title="Editar"
          onClick={() => onEdit(categoria)}>
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
            stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.415.586H9v-2a2 2 0 01.586-1.414z" />
          </svg>
        </button>
        <button className="g-icon-btn delete" title="Eliminar"
          onClick={() => onDelete(categoria.id)}>
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
            stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1m-4 0h10" />
          </svg>
        </button>
      </div>
    </div>
  );
}