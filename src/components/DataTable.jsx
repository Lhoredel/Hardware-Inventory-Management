import { Pencil, Trash2 } from "lucide-react";
export default function DataTable({ columns, rows, onEdit, onDelete, empty = "No records found." }) {
  return <div className="table-wrap"><table><thead><tr>{columns.map(column => <th key={column.key}>{column.label}</th>)}{(onEdit || onDelete) && <th>Actions</th>}</tr></thead><tbody>
    {rows.length ? rows.map(row => <tr key={row.id}>{columns.map(column => <td key={column.key}>{column.render ? column.render(row) : (row[column.key] ?? "—")}</td>)}{(onEdit || onDelete) && <td><div className="row-actions">{onEdit && <button onClick={() => onEdit(row)} title="Edit"><Pencil size={15}/></button>}{onDelete && <button className="delete" onClick={() => onDelete(row)} title="Delete"><Trash2 size={15}/></button>}</div></td>}</tr>) : <tr><td className="empty-cell" colSpan={columns.length + 1}>{empty}</td></tr>}
  </tbody></table></div>;
}
