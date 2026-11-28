export default function StatCard({ title, value, detail, icon: Icon, tone = "blue" }) {
  return <article className={`stat-card ${tone}`}><div className="stat-head"><span>{title}</span><i><Icon size={18}/></i></div><strong>{value}</strong><small>{detail}</small></article>;
}
