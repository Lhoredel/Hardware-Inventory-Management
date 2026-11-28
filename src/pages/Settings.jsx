import { useState } from "react";
export default function Settings() {
  const [dark, setDark] = useState(() => localStorage.getItem("hims_dark") === "true");
  function toggle(event) { const value = event.target.checked; setDark(value); localStorage.setItem("hims_dark", String(value)); document.body.classList.toggle("dark-theme", value); }
  return <><div className="page-heading"><div><span className="eyebrow">PREFERENCES</span><h1>Settings</h1><p>Configure your workspace preferences.</p></div></div><section className="panel settings-panel"><h2>Appearance</h2><p>Choose the preferred interface appearance.</p><label className="setting-row"><span><b>Dark mode</b><small>Switch the interface to a darker color scheme.</small></span><input type="checkbox" checked={dark} onChange={toggle}/></label><div className="settings-note">This demo stores application data in this browser. Connect a secure backend before using it with real users or business records.</div></section></>;
}
