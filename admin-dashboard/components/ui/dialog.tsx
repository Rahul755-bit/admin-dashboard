"use client";

import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext() {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error("Dialog components must be used inside <Dialog>.");
  }

  return context;
}

type DialogProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Dialog({ children, open, onOpenChange }: DialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const resolvedOpen = open ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;
  const value = useMemo(
    () => ({
      open: resolvedOpen,
      setOpen,
    }),
    [resolvedOpen, setOpen],
  );

  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

type DialogTriggerProps = {
  children: ReactElement<{ onClick?: () => void }>;
};

export function DialogTrigger({ children }: DialogTriggerProps) {
  const { setOpen } = useDialogContext();

  if (!isValidElement(children)) {
    return null;
  }

  return cloneElement(children, {
    onClick: () => {
      children.props.onClick?.();
      setOpen(true);
    },
  });
}

type DialogContentProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function DialogContent({ className = "", children, ...props }: DialogContentProps) {
  const { open, setOpen } = useDialogContext();

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <div
        className={[
          "relative z-10 w-full max-w-lg rounded-[28px] border border-[var(--border)] bg-white p-6 shadow-[0_30px_70px_rgba(15,23,42,0.25)]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        role="dialog"
        aria-modal="true"
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={["space-y-2", className].filter(Boolean).join(" ")} {...props} />;
}

export function DialogTitle({ className = "", ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={["text-xl font-semibold tracking-tight text-slate-950", className].filter(Boolean).join(" ")} {...props} />
  );
}

export function DialogDescription({
  className = "",
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={["text-sm leading-6 text-slate-500", className].filter(Boolean).join(" ")} {...props} />;
}

export function DialogFooter({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={["mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
