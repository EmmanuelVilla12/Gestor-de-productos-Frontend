import { useEffect, useState, useCallback } from "react";
import {
  getProductos, createProducto, updateProducto, deleteProducto,
  getCategorias, createCategoria, updateCategoria, deleteCategoria,
} from "./api";
import FormProducto  from "./components/FormProducto";
import ProductoCard  from "./components/ProductoCard";
import FormCategoria from "./components/FormCategoria";
import CategoriaCard from "./components/CategoriaCard";
import "./App.css";

// ── Toast ─────────────────────────────────────────────────────────────────
function Toast({ toasts }) {
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:50,
      display:"flex", flexDirection:"column", gap:8, pointerEvents:"none" }}>
      {toasts.map(t => (
        <div key={t.id} className={`g-toast ${t.type}`}>
          {t.type === "success" ? "✦ " : "✕ "}{t.message}
        </div>
      ))}
    </div>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────
function Skeletons({ n = 3 }) {
  return Array.from({ length: n }).map((_, i) => (
    <div key={i} className="g-skeleton">
      <div className="g-skeleton-line" style={{ width:"55%" }} />
      <div className="g-skeleton-line" style={{ width:"30%" }} />
      <div className="g-skeleton-line" style={{ width:"40%", marginBottom:0 }} />
    </div>
  ));
}

// ── Modal confirmación ────────────────────────────────────────────────────
function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="g-overlay">
      <div className="g-modal">
        <p style={{ fontSize:13, fontFamily:"'Cinzel',serif", letterSpacing:"0.05em",
          color:"var(--text-body)", marginBottom:24, lineHeight:1.7 }}>
          {message}
        </p>
        <div style={{ display:"flex", gap:10 }}>
          <button className="g-btn g-btn-ghost" style={{ flex:1 }} onClick={onCancel}>
            Cancelar
          </button>
          <button className="g-btn g-btn-danger" style={{ flex:1 }} onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Hook toast ────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  }, []);
  return { toasts, push };
}

// ── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [productos,  setProductos]  = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editProducto,  setEditProducto]  = useState(null);
  const [editCategoria, setEditCategoria] = useState(null);
  const [loading,  setLoading]  = useState({ productos: true, categorias: true });
  const [error,    setError]    = useState({ productos: null, categorias: null });
  const [activeTab, setActiveTab] = useState("productos");
  const [confirm, setConfirm]   = useState(null);
  const { toasts, push } = useToast();

  const cargarProductos = useCallback(async () => {
    setLoading(l => ({ ...l, productos: true }));
    try {
      const res = await getProductos();
      setProductos(res.data.data);
      setError(e => ({ ...e, productos: null }));
    } catch { setError(e => ({ ...e, productos: "No se pudieron cargar los productos." })); }
    finally  { setLoading(l => ({ ...l, productos: false })); }
  }, []);

  const cargarCategorias = useCallback(async () => {
    setLoading(l => ({ ...l, categorias: true }));
    try {
      const res = await getCategorias();
      setCategorias(res.data.data);
      setError(e => ({ ...e, categorias: null }));
    } catch { setError(e => ({ ...e, categorias: "No se pudieron cargar las categorías." })); }
    finally  { setLoading(l => ({ ...l, categorias: false })); }
  }, []);

  useEffect(() => { cargarProductos(); cargarCategorias(); }, []);

  const handleProducto = async (data) => {
    try {
      if (editProducto) { await updateProducto(editProducto.id, data); push("Producto actualizado"); setEditProducto(null); }
      else              { await createProducto(data); push("Producto creado"); }
      cargarProductos();
    } catch { push("Error al guardar el producto", "error"); }
  };

  const handleCategoria = async (data) => {
    try {
      if (editCategoria) { await updateCategoria(editCategoria.id, data); push("Categoría actualizada"); setEditCategoria(null); }
      else               { await createCategoria(data); push("Categoría creada"); }
      cargarCategorias();
    } catch { push("Error al guardar la categoría", "error"); }
  };

  const confirmarEliminar = async () => {
    if (!confirm) return;
    try {
      if (confirm.type === "producto") { await deleteProducto(confirm.id); push("Producto eliminado"); cargarProductos(); }
      else                             { await deleteCategoria(confirm.id); push("Categoría eliminada"); cargarCategorias(); }
    } catch { push("Error al eliminar", "error"); }
    finally  { setConfirm(null); }
  };

  const isProductos = activeTab === "productos";

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg-void)", position:"relative", zIndex:1 }}>

      {/* ── Header ── */}
      <header className="g-header">
        <div style={{ maxWidth:960, margin:"0 auto", padding:"16px 24px",
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <h1 className="font-display" style={{ fontSize:18, fontWeight:600,
              color:"var(--text-ivory)", letterSpacing:"0.14em", textTransform:"uppercase" }}>
              ✦ Inventario
            </h1>
            <p style={{ fontSize:12, color:"var(--text-ash)", marginTop:2,
              fontStyle:"italic", letterSpacing:"0.04em" }}>
              Sistema de gestión
            </p>
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <div className="g-stat">
              <div className="g-stat-number">{productos.length}</div>
              <div className="g-stat-label">Productos</div>
            </div>
            <div className="g-stat">
              <div className="g-stat-number">{categorias.length}</div>
              <div className="g-stat-label">Categorías</div>
            </div>
          </div>
        </div>
        <div style={{ maxWidth:960, margin:"0 auto", padding:"0 24px" }}>
          <div className="g-tabs">
            {["productos","categorias"].map(tab => (
              <button key={tab} className={`g-tab ${activeTab===tab?"active":""}`}
                onClick={() => setActiveTab(tab)}>
                {tab === "productos" ? "✦  Productos" : "◈  Categorías"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth:960, margin:"0 auto", padding:"32px 24px" }}>

        {(isProductos ? error.productos : error.categorias) && (
          <div style={{ background:"#1a0a0a", border:"1px solid var(--red-mid)",
            borderRadius:6, padding:"10px 16px", marginBottom:20,
            display:"flex", alignItems:"center", justifyContent:"space-between",
            fontSize:13, color:"#e08080" }}>
            ⚠ {isProductos ? error.productos : error.categorias}
            <button onClick={isProductos ? cargarProductos : cargarCategorias}
              style={{ textDecoration:"underline", background:"none", border:"none",
                color:"inherit", cursor:"pointer", fontSize:12 }}>
              Reintentar
            </button>
          </div>
        )}

        <div style={{ display:"grid", gridTemplateColumns:"360px 1fr", gap:28, alignItems:"start" }}>

          <div style={{ position:"sticky", top:140 }}>
            {isProductos
              ? <FormProducto  onSubmit={handleProducto}  productoEdit={editProducto}
                  onCancelEdit={() => setEditProducto(null)} />
              : <FormCategoria onSubmit={handleCategoria} categoriaEdit={editCategoria}
                  onCancelEdit={() => setEditCategoria(null)} />
            }
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {isProductos ? (
              loading.productos ? <Skeletons n={3} />
              : productos.length === 0
                ? <div className="g-empty">
                    <div className="g-empty-icon">⬡</div>
                    <div className="g-empty-title">Sin productos</div>
                    <div className="g-empty-sub">Agrega uno con el formulario</div>
                  </div>
                : productos.map(p => (
                    <ProductoCard key={p.id} producto={p}
                      onEdit={prod => setEditProducto(prod)}
                      onDelete={id => setConfirm({ type:"producto", id })}
                      isEditing={editProducto?.id === p.id} />
                  ))
            ) : (
              loading.categorias ? <Skeletons n={2} />
              : categorias.length === 0
                ? <div className="g-empty">
                    <div className="g-empty-icon">◈</div>
                    <div className="g-empty-title">Sin categorías</div>
                    <div className="g-empty-sub">Crea una con el formulario</div>
                  </div>
                : categorias.map(c => (
                    <CategoriaCard key={c.id} categoria={c}
                      onEdit={cat => setEditCategoria(cat)}
                      onDelete={id => setConfirm({ type:"categoria", id })}
                      isEditing={editCategoria?.id === c.id} />
                  ))
            )}
          </div>
        </div>
      </main>

      {confirm && (
        <ConfirmModal
          message={`¿Eliminar este ${confirm.type==="producto"?"producto":"categoría"}? Esta acción no se puede deshacer.`}
          onConfirm={confirmarEliminar}
          onCancel={() => setConfirm(null)} />
      )}
      <Toast toasts={toasts} />
    </div>
  );
}