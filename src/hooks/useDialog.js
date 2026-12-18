import { useEffect, useRef } from "react";

export default function useDialog(open, onClose) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);
  const dialogProps = {
    ref,
    onClose,
    onClick: (e) => { if (e.target === ref.current) onClose(); },
  };
  return dialogProps;
}
