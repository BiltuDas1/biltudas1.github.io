import { Turnstile } from "@marsidev/react-turnstile";
import { useRef } from "react";
import { Dialog } from "@base-ui/react/dialog";

type CaptchaProps = {
  siteKey: string;
  action: string;
  onUserExit: () => void;
  onSuccess: (token: string) => void;
  onError?: (error: string) => void;
  onExpire?: (token: string) => void;
  onWidgetLoad?: (widgetID: string) => void;
  onFinally?: () => void;
};

export function Captcha({
  siteKey,
  action,
  onUserExit,
  onSuccess,
  onError,
  onExpire,
  onWidgetLoad,
  onFinally,
}: CaptchaProps) {
  const message = useRef<HTMLParagraphElement>(null);

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onUserExit()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-9999 bg-text-primary/70" />

        <Dialog.Popup className="fixed left-1/2 top-1/2 z-9999 -translate-x-1/2 -translate-y-1/2 w-max outline-none">
          <div className="bg-white p-4 flex flex-col items-center select-none">
            <Turnstile
              siteKey={siteKey}
              options={{ action }}
              onSuccess={(token) => {
                onSuccess(token);
                onFinally?.();
              }}
              onError={(error) => {
                onError?.(error);
                onFinally?.();
              }}
              onExpire={(token) => {
                onExpire?.(token);
                onFinally?.();
              }}
              onWidgetLoad={(widgetID) => {
                if (message.current) {
                  message.current.innerText =
                    "Please wait until verification is complete";
                }
                onWidgetLoad?.(widgetID);
              }}
            />

            <p
              ref={message}
              className="cursor-default font-bold font-quicksand"
            >
              Loading Captcha...
            </p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
