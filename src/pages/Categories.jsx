import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { useInventory } from "../context/InventoryContext";
export default function Categories() {
  const { categories, setCategories, products } = useInventory(); const [name, setName] = useState("");
  function add(event) { event.preventDefault(); const value = name.trim(); if (value && !categories.includes(value)) setCategories([...categories, value]); setName(""); }
  return <><div className="page-heading"><div><span className="eyebrow">ORGANIZATION</span><h1>Categories</h1><p>Organize products by category.</p></div></div><section className="panel"><form className="inline-form" onSubmit={add}><input className="field" value={name} onChange={e => setName(e.target.value)} placeholder="New category name" required/><button className="btn primary"><Plus size={15}/> Add category</button></form><div className="simple-list">{categories.map(category => <div className="list-row" key={category}><span>{category}</span><small>{products.filter(p => p.category === category).length} products</small><button className="icon-danger" onClick={() => setCategories(categories.filter(item => item !== category))}><Trash2 size={15}/></button></div>)}</div></section></>;
}
