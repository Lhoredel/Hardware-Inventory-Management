import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  return <div className="app-shell"><Sidebar open={open} onClose={() => setOpen(false)}/><div className="main-area"><Header onMenu={() => setOpen(true)} search={search} setSearch={setSearch}/><main className="page-content"><Outlet context={{ search }}/></main></div></div>;
}
