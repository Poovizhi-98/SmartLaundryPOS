import React from "react";
import "../../styles/modal.css";

interface Props {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

const Modal = ({ title, children, onClose }: Props) => {
  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <div className="modal-header">
          <h3>{title}</h3>

          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {children}
        </div>

      </div>

    </div>
  );
};

export default Modal;