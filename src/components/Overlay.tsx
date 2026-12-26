import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** A native modal contains keyboard focus and returns it to the opener on close. */
export function Overlay({ label, variant, onDismiss, children }: {
  label: string;
  variant: 'finder' | 'atlas';
  onDismiss: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return createPortal(
    <dialog ref={ref} aria-label={label} className={variant}
      onCancel={event => { event.preventDefault(); onDismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}>
      {children}
    </dialog>,
    document.body,
  );
}
