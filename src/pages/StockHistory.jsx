import { useInventory } from "../context/InventoryContext";
import DataTable from "../components/DataTable";
export default function StockHistory() {
  const { transactions } = useInventory();
  return <><div className="page-heading"><div><span className="eyebrow">STOCK MANAGEMENT</span><h1>Stock History</h1><p>Review all stock in and stock out transactions.</p></div></div><section className="panel"><DataTable columns={[{ key: "date", label: "Date and time" }, { key: "product", label: "Product" }, { key: "type", label: "Movement" }, { key: "qty", label: "Quantity" }, { key: "note", label: "Notes" }]} rows={transactions}/></section></>;
}
