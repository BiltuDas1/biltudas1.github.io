import { Turnstile } from "@marsidev/react-turnstile";
import { useRef } from "react";
import { createPortal } from "react-dom";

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

  return createPortal(
    <div
      className="fixed inset-0 z-9999 bg-text-primary/70 flex justify-center items-center"
      onClick={onUserExit}
    >
      <div
        className="bg-white p-4 flex flex-col items-center select-none"
        onClick={(event) => event.stopPropagation()}
      >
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

        <p ref={message} className="cursor-default font-bold font-quicksand">
          Loading Captcha...
        </p>
      </div>
    </div>,
    document.body,
  );
}
