import React from "react";
import { Modal } from "../components/Modal/Modal";
import "../components/Modal/Modal.css";

const ModalPage: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <h2>Modal Component</h2>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Example Modal">
        <p>This is a modal dialog.</p>
      </Modal>
      <p>Showcase and documentation for the Modal component goes here.</p>
      <pre>{`<Modal open={open} onClose={() => setOpen(false)} title="Example Modal">
  <p>This is a modal dialog.</p>
</Modal>`}</pre>
    </div>
  );
};

export default ModalPage;
