import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/login";
import { LoaderCircle } from "lucide-react";
import { Toast } from "@base-ui/react";
import { playSound } from "../../lib/audio";
import { getGraphQLClient } from "../../lib/graphql";
import { gql } from "graphql-request";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login" },
    {
      name: "description",
      content: "Login to the website",
    },
    {
      name: "robots",
      content: "noindex, nofollow",
    },
  ];
}

function isNumeric(value: string) {
  return /^[0-9]$/.test(value);
}

export default function Login() {
  const [otp, setOtp] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [isInvalid, setIsInvalid] = useState(false);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const toastManager = Toast.useToastManager();

  const inputHandler = () => {
    let newOtp = "";

    for (const input of inputRefs.current) {
      if (!input) {
        continue;
      }

      if (!input.value || !isNumeric(input.value)) {
        input.value = "";
        input.focus();
        break;
      }

      newOtp += input.value;
    }

    setOtp(newOtp);
  };

  const keyboardHandlder = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < inputRefs.current.length) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const pasteHandler = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    const pastedValue = event.clipboardData.getData("text").trim();

    if (!/^\d{1,6}$/.test(pastedValue)) return;

    const digits = pastedValue.split("");

    digits.forEach((digit, i) => {
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = digit;
      }
    });

    inputRefs.current[Math.min(digits.length, 5)]?.focus();

    inputHandler();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await getGraphQLClient().request(
        gql`
          mutation Login($otp: String!) {
            login(otp: $otp) {
              status
              message
            }
          }
        `,
        { otp },
      );

      if (response.login.status) {
        toastManager.add({
          description: response.login.message ?? "Login Successful",
          type: "success",
        });
        playSound("click_02");
      } else {
        toastManager.add({
          title: "Request failed",
          description: response.login.message ?? "Something went wrong",
          type: "error",
        });
        setIsInvalid(true);
        playSound("click_01");
      }
    } catch (error) {
      toastManager.add({
        title: "Network Error",
        description:
          "Something went wrong, check browser console for more information",
        type: "error",
      });
      playSound("click_04");
      console.error("Request failed:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    setIsInvalid(false);
    setIsSubmitDisabled(true);

    if (otp.length !== 6) {
      return;
    }

    setIsSubmitDisabled(false);
    handleSubmit();
  }, [otp]);

  return (
    <div className="w-full h-screen relative flex flex-col justify-center items-center">
      <div className="w-110 h-110 border-2 border-text-primary rounded-xl flex flex-col gap-7 items-center px-10 py-10">
        <div className="flex flex-col items-center gap-3">
          <img src="/favicon.ico" height={48} width={48} />
          <h1 className="font-quicksand text-3xl font-bold text-text-primary">
            Admin Verification
          </h1>
          <p className="font-saira text-base font-normal text-text-secondary text-center">
            Enter the 6-digit TOTP code from your authenticator app.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          {Array.from({ length: 6 }, (_, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              maxLength={1}
              inputMode="numeric"
              className={`border ${isInvalid ? "border-primary-red" : "border-primary-gray"} font-quicksand font-bold text-2xl h-15 w-13 text-center rounded-md outline-primary-blue`}
              onInput={inputHandler}
              onKeyDown={(e) => keyboardHandlder(e, index)}
              onPaste={pasteHandler}
            />
          ))}
        </div>
        <div className="w-full h-full">
          <button
            className="w-full py-3.5 bg-primary-blue text-white font-quicksand font-bold text-base rounded-md cursor-pointer flex flex-row justify-center"
            type="submit"
            disabled={isSubmitDisabled}
            onClick={handleSubmit}
          >
            {loading ? (
              <LoaderCircle size={24} className="animate-spin" />
            ) : (
              <span>Verify</span>
            )}
          </button>
        </div>
        <div className="w-full">
          <p className="font-saira text-sm text-text-ternary text-center">
            Time-based one-time password (TOTP)
          </p>
        </div>
        <input type="hidden" name="otp" value={otp} />
      </div>
    </div>
  );
}
