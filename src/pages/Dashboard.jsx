import { useInventory } from "../context/InventoryContext";
import { useOutletContext, Link } from "react-router-dom";
import { Package, AlertTriangle, Wallet, Plus, ArrowRight } from "lucide-react";
import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";
const peso = value => "₱" + Number(value || 0).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default function Dashboard() {
  const { products, transactions } = useInventory(); const { search = "" } = useOutletContext() || {};
  const low = products.filter(p => p.qty <= p.minimum); const value = products.reduce((sum, p) => sum + p.qty * p.price, 0);
  const recent = products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())).slice(0, 5);
  return <><div className="page-heading"><div><span className="eyebrow">HARDWARE INVENTORY</span><h1>Dashboard</h1><p>Welcome back! Here's what's happening with your inventory.</p></div><Link className="btn primary" to="/inventory/add"><Plus size={16}/> Add Product</Link></div>
    <div className="stats-grid"><StatCard title="Total Products" value={products.length} detail="Registered items" icon={Package}/><StatCard title="Low Stock Items" value={low.length} detail="At or below minimum" icon={AlertTriangle} tone="orange"/><StatCard title="Inventory Value" value={peso(value)} detail="Current stock valuation" icon={Wallet} tone="green"/></div>
    <section className="panel"><div className="panel-heading"><div><h2>Recent Products</h2><p>Your latest inventory overview</p></div><Link className="text-link" to="/inventory">View all <ArrowRight size={14}/></Link></div><DataTable columns={[{ key: "name", label: "Product name" }, { key: "category", label: "Category" }, { key: "qty", label: "Qty" }, { key: "price", label: "Price", render: row => peso(row.price) }]} rows={recent}/></section>
    <section className="panel"><div className="panel-heading"><div><h2>Recent Stock Activity</h2><p>Latest inventory movements</p></div><Link className="text-link" to="/stock-history">View history <ArrowRight size={14}/></Link></div><DataTable columns={[{ key: "date", label: "Date" }, { key: "product", label: "Product" }, { key: "type", label: "Type" }, { key: "qty", label: "Quantity" }]} rows={transactions.slice(0, 5)}/></section>
  </>;
}
