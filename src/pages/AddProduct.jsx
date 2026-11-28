import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInventory } from "../context/InventoryContext";
export default function AddProduct() {
  const { addProduct, categories, suppliers } = useInventory(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", sku: "", category: categories[0] || "Other", supplier: suppliers[0] || "", qty: 0, price: 0, minimum: 10 });
  const change = event => setForm({ ...form, [event.target.name]: event.target.value });
  function submit(event) { event.preventDefault(); addProduct(form); navigate("/inventory"); }
  return <><div className="page-heading"><div><span className="eyebrow">PRODUCT MANAGEMENT</span><h1>Add Product</h1><p>Register a new product in your inventory.</p></div></div><section className="panel form-panel"><form className="form-grid" onSubmit={submit}>
    <label>Product name<input name="name" value={form.name} onChange={change} required placeholder="Enter product name"/></label>
    <label>SKU / Product code<input name="sku" value={form.sku} onChange={change} required placeholder="e.g. PIP-003"/></label>
    <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
    <label>Supplier<select name="supplier" value={form.supplier} onChange={change}><option value="">Select supplier</option>{suppliers.map(supplier => <option key={supplier}>{supplier}</option>)}</select></label>
    <label>Initial quantity<input type="number" min="0" name="qty" value={form.qty} onChange={change} required/></label>
    <label>Unit price (₱)<input type="number" min="0" step=".01" name="price" value={form.price} onChange={change} required/></label>
    <label>Low stock threshold<input type="number" min="0" name="minimum" value={form.minimum} onChange={change}/></label>
    <div className="form-actions"><button type="button" className="btn secondary" onClick={() => navigate("/inventory")}>Cancel</button><button className="btn primary">Save Product</button></div>
  </form></section></>;
}
