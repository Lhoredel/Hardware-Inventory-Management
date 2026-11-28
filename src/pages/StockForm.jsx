import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { useInventory } from "../context/InventoryContext";
export default function StockForm({ type }) {
  const { products, moveStock } = useInventory(); const navigate = useNavigate();
  const [form, setForm] = useState({ productId: products[0]?.id || "", qty: 1, note: "" }); const [error, setError] = useState("");
  function submit(event) { event.preventDefault(); try { moveStock(form.productId, type, form.qty, form.note); navigate("/stock-history"); } catch (err) { setError(err.message); } }
  const Icon = type === "Stock In" ? ArrowDownToLine : ArrowUpFromLine;
  return <><div className="page-heading"><div><span className="eyebrow">STOCK MANAGEMENT</span><h1>{type}</h1><p>Record {type.toLowerCase()} inventory movement.</p></div></div><section className="panel form-panel"><div className="form-intro"><Icon size={25}/><div><b>{type} transaction</b><small>Update the available product quantity.</small></div></div>{error && <p className="error-text">{error}</p>}<form className="form-grid one-col" onSubmit={submit}>
    <label>Product<select value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })} required>{products.map(product => <option value={product.id} key={product.id}>{product.name} — Available: {product.qty}</option>)}</select></label>
    <label>Quantity<input type="number" min="1" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} required/></label>
    <label>Notes (optional)<textarea rows="3" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder="Supplier, reason or reference number"/></label>
    <div className="form-actions"><button type="button" className="btn secondary" onClick={() => navigate(-1)}>Cancel</button><button className="btn primary"><Icon size={16}/> Save {type}</button></div>
  </form></section></>;
}
