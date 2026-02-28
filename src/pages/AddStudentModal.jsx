import { useEffect, useRef } from "react";
import "../css/modal.css";

export default function AddStudentModal({ open, onClose }) {
  const dialogRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const onOverlayMouseDown = (e) => {
    // close only if clicking the overlay, not inside the modal
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="overlay" onMouseDown={onOverlayMouseDown}>
      <div className="modal" ref={dialogRef} role="dialog" aria-modal="true">
        <div className="modalHeader">
          <div>
            <h2 className="title">Add Student Record</h2>
            <p className="subtitle">
              Fill in the information below to add a new student to the records
              system.
            </p>
          </div>

          <button className="iconBtn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div className="modalBody">
          <label className="label">Student Photo</label>

          <div className="uploadBox">
            <div className="uploadIcon">⬆</div>
            <div className="uploadText">Click to upload or drag and drop</div>
            <div className="uploadHint">PNG, JPG up to 5MB</div>

          </div>

          <div className="field">
            <label className="label">
              ID Number <span className="req">*</span>
            </label>
            <input className="input" placeholder="e.g., 2022300199" />
          </div>

          <div className="field">
            <label className="label">
              Full Name <span className="req">*</span>
            </label>
            <input className="input" placeholder="e.g., Juan Dela Cruz" />
          </div>

          <div className="field">
            <label className="label">
              Program <span className="req">*</span>
            </label>
            <input className="input" placeholder="e.g., BSIT" />
          </div>

          <div className="field">
            <label className="label">
              Year Level <span className="req">*</span>
            </label>
            <select className="input">
              <option value="">Select year level</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
              <option>5th Year</option>
            </select>
          </div>

          <div className="field">
            <label className="label">Validity Status</label>
            <select className="input">
              <option>Not Verified</option>
              <option>Verified</option>
              <option>Invalid</option>
            </select>
          </div>

          {/* Add more fields to test scrolling */}
          <div style={{ height: 24 }} />
        </div>

        <div className="modalFooter">
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary">Save</button>
        </div>
      </div>
    </div>
  );
}