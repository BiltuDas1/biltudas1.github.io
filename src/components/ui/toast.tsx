import { Toast } from "@base-ui/react/toast";
import { X } from "lucide-react";

function ToastViewport() {
  const toastManager = Toast.useToastManager();

  return (
    <Toast.Portal>
      <Toast.Viewport className="fixed right-4 top-4 z-50 flex w-80 flex-col gap-2 outline-none">
        {toastManager.toasts.map((toast) => (
          <Toast.Root
            key={toast.id}
            toast={toast}
            className="rounded-lg border bg-white p-4 shadow-lg"
          >
            <Toast.Content className="flex items-start justify-between gap-3">
              <div>
                <Toast.Title className="font-semibold text-text-primary">
                  {toast.title}
                </Toast.Title>
                <Toast.Description className="text-sm text-text-secondary">
                  {toast.description}
                </Toast.Description>
              </div>

              <Toast.Close className="text-text-primary cursor-pointer">
                <X size={24} />
              </Toast.Close>
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function AppToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <Toast.Provider timeout={5000}>
      <ToastViewport />
      {children}
    </Toast.Provider>
  );
}
