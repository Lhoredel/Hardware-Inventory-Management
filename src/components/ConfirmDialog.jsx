import Modal from "./Modal";
export default function ConfirmDialog({ title = "Confirm action", message, onCancel, onConfirm }) {
  return <Modal title={title} onClose={onCancel}><p>{message}</p><div className="form-actions"><button className="btn secondary" onClick={onCancel}>Cancel</button><button className="btn danger" onClick={onConfirm}>Delete</button></div></Modal>;
}
