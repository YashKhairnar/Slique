import { ReactNode } from "react";

// Dialog Component
export function Dialog({ open, onOpenChange, children }: {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={() => onOpenChange(false)}
      ></div>
      <div className="bg-white shadow-lg z-50 max-w-screen-xl ">
        {children}
      </div>
    </div>
  );
}

// Dialog Content Component
export function DialogContent({ className, children }: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`p-6 ${className}`}>{children}
  </div>;
}

// Dialog Header Component
export function DialogHeader({ children }: {
  children: ReactNode;
}) {
  return <div className="px-6 py-4 border-b bg-gray-100 rounded-t-lg">{children}</div>;
}

// Dialog Title Component
export function DialogTitle({ children }: {
  children: ReactNode;
}) {
  return <h2 className="text-xl font-semibold text-gray-900">{children}</h2>;
}

// Dialog Footer Component
export function DialogFooter({ children }: {
  children: ReactNode;
}) {
  return (
    <div className="px-6 py-4 border-t bg-gray-100 rounded-b-lg flex justify-end gap-2">
      {children}
    </div>
  );
}
