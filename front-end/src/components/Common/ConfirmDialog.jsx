import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  isOpen,
  title = "Confirm",
  message,
  onCancel,
  onConfirm,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title}>
      <p className="mb-4 text-sm text-gray-700">{message}</p>
      <div className="flex justify-end gap-2">
        <Button type="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="danger" onClick={onConfirm}>
          Confirm
        </Button>
      </div>
    </Modal>
  );
}
