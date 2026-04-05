export default function ProductoCard({ producto, onEdit, onDelete, isEditing }) {
  const inicial = producto.nombre?.charAt(0).toUpperCase() ?? "?";

  const precio = Number(producto.precio).toLocaleString("es-AR", {
    style: "currency", currency: "ARS", minimumFractionDigits: 2,
  });

  return (
    <div className={`g-card ${isEditing ? "active" : ""}`}
      style={{ padding:"14px 16px" }}>

      <div style={{ display:"flex", alignItems:"flex-start",
        justifyContent:"space-between", gap:12 }}>

        {/* Avatar + Info */}
        <div style={{ display:"flex", alignItems:"flex-start", gap:12, minWidth:0 }}>
          <div className="g-avatar" style={{ marginTop:2 }}>{inicial}</div>

          <div style={{ minWidth:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
              <span className="font-display" style={{ fontSize:13, fontWeight:500,
                color:"var(--text-warm)", letterSpacing:"0.06em" }}>
                {producto.nombre}
              </span>
              {isEditing && (
                <span style={{ fontSize:11, color:"var(--gold-mid)",
                  fontStyle:"italic", fontFamily:"'Cormorant Garamond',serif" }}>
                  editando…
                </span>
              )}
            </div>

            <div className="g-price" style={{ marginTop:3 }}>{precio}</div>

            {producto.descripcion && (
              <p style={{ fontSize:13, color:"var(--text-dim)", marginTop:5,
                fontStyle:"italic", display:"-webkit-box", WebkitLineClamp:2,
                WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                {producto.descripcion}
              </p>
            )}

            <div style={{ marginTop:8 }}>
              {producto.categoria?.nombre
                ? <span className="g-badge g-badge-cat">◈ {producto.categoria.nombre}</span>
                : producto.id_categoria
                  ? <span className="g-badge g-badge-cat" style={{ opacity:.6 }}>
                      Cat. #{producto.id_categoria}
                    </span>
                  : null
              }
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div style={{ display:"flex", gap:4, flexShrink:0 }}>
          <button className="g-icon-btn edit" title="Editar"
            onClick={() => onEdit(producto)}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.415.586H9v-2a2 2 0 01.586-1.414z" />
            </svg>
          </button>
          <button className="g-icon-btn delete" title="Eliminar"
            onClick={() => onDelete(producto.id)}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1m-4 0h10" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}