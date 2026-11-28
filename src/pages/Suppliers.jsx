import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { useInventory } from "../context/InventoryContext";
export default function Suppliers() {
  const { suppliers, setSuppliers, products } = useInventory(); const [name, setName] = useState("");
  function add(event) { event.preventDefault(); const value = name.trim(); if (value && !suppliers.includes(value)) setSuppliers([...suppliers, value]); setName(""); }
  return <><div className="page-heading"><div><span className="eyebrow">SUPPLY MANAGEMENT</span><h1>Suppliers</h1><p>Manage your hardware suppliers.</p></div></div><section className="panel"><form className="inline-form" onSubmit={add}><input className="field" value={name} onChange={e => setName(e.target.value)} placeholder="Supplier or company name" required/><button className="btn primary"><Plus size={15}/> Add supplier</button></form><div className="simple-list">{suppliers.map(supplier => <div className="list-row" key={supplier}><span>{supplier}</span><small>{products.filter(p => p.supplier === supplier).length} products</small><button className="icon-danger" onClick={() => setSuppliers(suppliers.filter(item => item !== supplier))}><Trash2 size={15}/></button></div>)}</div></section></>;
}
