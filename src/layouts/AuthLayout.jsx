import { Outlet } from "react-router-dom";
import { Boxes } from "lucide-react";
export default function AuthLayout() {
  return <div className="auth-layout"><section className="auth-brand"><div className="auth-logo"><Boxes size={58}/></div><h2>HARDWARE INVENTORY<br/>MANAGEMENT SYSTEM</h2><p>Track products and stock levels with ease.</p></section><section className="auth-content"><Outlet/></section></div>;
}
