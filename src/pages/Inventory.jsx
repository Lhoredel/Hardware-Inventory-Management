import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useInventory } from "../context/InventoryContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
const peso = value => "₱" + Number(value || 0).toFixed(2);
export default function Inventory() {
  const { products, updateProduct, deleteProduct } = useInventory();
  const [edit, setEdit] = useState(null), [remove, setRemove] = useState(null), [query, setQuery] = useState("");
  const rows = products.filter(p => `${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query.toLowerCase())).map(p => ({ ...p, status: p.qty <= p.minimum ? "Low stock" : "In stock" }));
  function save(event) { event.preventDefault(); updateProduct(edit); setEdit(null); }
  return <><div className="page-heading"><div><span className="eyebrow">PRODUCT MANAGEMENT</span><h1>Inventory</h1><p>Manage product details and stock levels.</p></div><Link to="/inventory/add" className="btn primary"><Plus size={16}/> Add Product</Link></div>
    <section className="panel"><div className="toolbar"><input className="field search-field" placeholder="Search name, SKU or category..." value={query} onChange={e => setQuery(e.target.value)}/><span className="muted">{rows.length} products</span></div>
      <DataTable columns={[{ key: "sku", label: "SKU" }, { key: "name", label: "Product name" }, { key: "category", label: "Category" }, { key: "qty", label: "Quantity" }, { key: "price", label: "Unit price", render: row => peso(row.price) }, { key: "status", label: "Status", render: row => <span className={`status ${row.status === "Low stock" ? "low" : "good"}`}>{row.status}</span> }]} rows={rows} onEdit={setEdit} onDelete={setRemove}/>
    </section>
    {edit && <Modal title="Edit Product" onClose={() => setEdit(null)}><form className="form-grid" onSubmit={save}>{["name", "sku", "category", "supplier", "qty", "price", "minimum"].map(key => <label key={key}>{key}<input type={["qty", "price", "minimum"].includes(key) ? "number" : "text"} value={edit[key] ?? ""} onChange={e => setEdit({ ...edit, [key]: e.target.value })}/></label>)}<div className="form-actions"><button type="button" className="btn secondary" onClick={() => setEdit(null)}>Cancel</button><button className="btn primary">Save changes</button></div></form></Modal>}
    {remove && <ConfirmDialog message={`Delete ${remove.name}? This cannot be undone.`} onCancel={() => setRemove(null)} onConfirm={() => { deleteProduct(remove.id); setRemove(null); }}/>}
  </>;
}
