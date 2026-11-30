import { Turnstile } from "@marsidev/react-turnstile";
import { useRef } from "react";

type CaptchaProps = {
  siteKey: string;
  action: string;
  showCaptchaFunc: (value: boolean) => void;
  onSuccess: (token: string) => void;
  onError?: (error: string) => void;
  onExpire?: (token: string) => void;
  onWidgetLoad?: (widgetID: string) => void;
  onFinally?: () => void;
};

export function Captcha({
  siteKey,
  action,
  showCaptchaFunc,
  onSuccess,
  onError,
  onExpire,
  onWidgetLoad,
  onFinally,
}: CaptchaProps) {
  const message = useRef<HTMLParagraphElement>(null);

  return (
    <div
      className="fixed top-0 left-0 w-screen h-screen bg-text-primary/70 flex justify-center items-center z-20"
      onClick={() => showCaptchaFunc(false)}
    >
      <div
        className="bg-white p-4 flex flex-col items-center select-none"
        onClick={(event) => event.stopPropagation()}
      >
        <Turnstile
          siteKey={siteKey}
          options={{ action: action }}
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
            if (onWidgetLoad !== undefined) onWidgetLoad(widgetID);
          }}
        />
        <p ref={message} className="cursor-default font-bold font-quicksand">
          Loading Captcha...
        </p>
      </div>
    </div>
  );
}
