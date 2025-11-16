import "./Modal.css"

export default function Modal({ mensaje, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <p>{mensaje}</p>
        {onClose && <button onClick={onClose}>Cerrar</button>}
      </div>
    </div>
  );
}
