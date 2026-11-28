import { X } from "lucide-react";
export default function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="modal"><div className="modal-title"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X/></button></div>{children}</section></div>;
}
