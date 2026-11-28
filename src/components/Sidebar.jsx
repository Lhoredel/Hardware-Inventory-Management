import { NavLink } from "react-router-dom";
import { Boxes, LayoutDashboard, Package, Tags, Truck, ArrowDownToLine, ArrowUpFromLine, History, Users, FileBarChart, Settings, LogOut, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const groups = [
  { title: "OVERVIEW", items: [["Dashboard", "/", LayoutDashboard], ["Inventory", "/inventory", Package], ["Categories", "/categories", Tags], ["Suppliers", "/suppliers", Truck]] },
  { title: "STOCK MANAGEMENT", items: [["Stock In", "/stock-in", ArrowDownToLine], ["Stock Out", "/stock-out", ArrowUpFromLine], ["Stock History", "/stock-history", History]] },
  { title: "ADMINISTRATION", items: [["Users", "/users", Users], ["Reports", "/reports", FileBarChart], ["Settings", "/settings", Settings]] }
];
export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth();
  return <>
    <aside className={`sidebar ${open ? "show" : ""}`}>
      <div className="side-brand"><span className="brand-icon"><Boxes size={23}/></span><b>HARDWARE INVENTORY<small>MANAGEMENT SYSTEM</small></b><button className="side-close" onClick={onClose}><X/></button></div>
      <div className="side-scroll">{groups.map(group => <div className="nav-group" key={group.title}><p>{group.title}</p>{group.items.map(([label, to, Icon]) => <NavLink end={to === "/"} onClick={onClose} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`} to={to} key={to}><Icon size={17}/><span>{label}</span></NavLink>)}</div>)}</div>
      <button className="side-link side-logout" onClick={logout}><LogOut size={17}/><span>Logout</span></button>
      <div className="side-foot">◈ &nbsp; Inventory workspace</div>
    </aside>
    {open && <button className="side-scrim" onClick={onClose} aria-label="Close navigation"/>}
  </>;
}
