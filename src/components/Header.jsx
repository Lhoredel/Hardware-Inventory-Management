import { Menu, Search, CircleUserRound, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Header({ onMenu, search, setSearch }) {
  const { user } = useAuth();
  return <header className="header"><button className="menu-btn" onClick={onMenu} aria-label="Open menu"><Menu/></button><div className="header-search"><Search size={16}/><input placeholder="Search inventory..." value={search} onChange={event => setSearch(event.target.value)}/></div><div className="header-user"><CircleUserRound size={21}/><span>{user?.name || "Admin"}</span><ChevronDown size={14}/></div></header>;
}
