import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useInventory } from "../context/InventoryContext";
export default function Users() {
  const { users, setUsers } = useInventory(); const [form, setForm] = useState({ name: "", email: "", role: "Staff" });
  function submit(event) { event.preventDefault(); setUsers([...users, { ...form, id: Date.now() }]); setForm({ name: "", email: "", role: "Staff" }); }
  return <><div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Users</h1><p>Manage system user records and roles.</p></div></div><section className="panel"><form className="inline-form user-form" onSubmit={submit}><input className="field" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required/><input className="field" type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required/><select className="field" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}><option>Staff</option><option>Admin</option></select><button className="btn primary"><Plus size={15}/> Add user</button></form><div className="simple-list">{users.map(user => <div className="list-row" key={user.id}><div><b>{user.name}</b><small className="user-email">{user.email}</small></div><span className="role-pill">{user.role}</span><button className="icon-danger" onClick={() => setUsers(users.filter(item => item.id !== user.id))}><Trash2 size={15}/></button></div>)}</div></section></>;
}
