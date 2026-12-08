import { ArrowRight, Loader, Lock, X } from "lucide-react";
import ContactCard from "../../ui/homepage/contactcard";
import type { ContactCardType } from "../../../types/contactcard";
import { Tooltip } from "@base-ui/react/tooltip";
import { useEffect, useState } from "react";
import { Captcha } from "../../ui/homepage/captcha";
import parsePhoneNumber from "libphonenumber-js";
import axios from "axios";

type ContactProps = {
  siteKey: string;
  phoneNumberAPI: string;
  list: ContactCardType[];
};

export default function Contact({
  siteKey,
  phoneNumberAPI,
  list,
}: ContactProps) {
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load phone number from local storage
  useEffect(() => {
    const cached = localStorage.getItem("phone");

    if (cached) {
      const data = JSON.parse(cached);

      if (Date.now() < data.expiry) {
        setPhone(data.value);
      } else {
        localStorage.removeItem("phone");
      }
    }
  }, []);

  useEffect(() => {
    if (showCaptcha) {
      setisLoading(true);
    }
  }, [showCaptcha]);

  // Save phone number
  useEffect(() => {
    if (phone) {
      localStorage.setItem(
        "phone",
        JSON.stringify({
          value: phone,
          expiry: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
        }),
      );
    }
  }, [phone]);

  return (
    <section id="contact" className="flex flex-col gap-4 xl:gap-6 py-8 xl:py-0">
      <div className="flex flex-col gap-4 xl:gap-6">
        <h1 className="font-quicksand font-bold text-3xl xl:text-4xl text-text-primary">
          Contact
        </h1>
        <hr className="w-full border-text-secondary" />
      </div>
      <div className="relative w-full font-saira flex flex-col gap-3 xl:gap-4">
        <ContactCard
          caption="E-mail"
          previewText="hello@biswajitdas.in"
          url="mailto:hello@biswajitdas.in"
          target="_self"
        />

        {showCaptcha ? (
          <Captcha
            siteKey={siteKey}
            action="phone_number_reveal"
            onUserExit={() => {
              setShowCaptcha(false);
              setisLoading(false);
            }}
            onSuccess={(token) => {
              axios
                .post(`${phoneNumberAPI}/getPhoneNumber`, { token })
                .then((response) => {
                  setPhone(response?.data?.data?.phone ?? null);
                })
                .catch((error) => {
                  if (axios.isAxiosError(error)) {
                    if (error.response) {
                      console.log("HTTP Status:", error.response.status);
                      console.log("Payload:", error.response.data);

                      if (
                        error.response.status >= 400 &&
                        error.response.status < 500 &&
                        error.response.data?.status === false
                      ) {
                        setError(error.response.data?.message ?? null);
                      }
                    } else {
                      setError("Network Error");
                      console.error("Network error:", error.message);
                    }
                  }
                })
                .finally(() => {
                  setTimeout(() => {
                    setisLoading(false);
                  }, 2000);
                });
            }}
            onFinally={() => {
              setTimeout(() => {
                setShowCaptcha(false);
              }, 1500);
            }}
            onError={() => {
              setError("Unknown Error, Please try again later");
              console.error("Turnstile failed");
            }}
            onExpire={() => {
              setError("Token Expired, reload the page and try again");
              console.log("Turnstile token expired");
            }}
          />
        ) : undefined}

        <div
          className="w-full py-6 px-8 hidden xl:flex flex-row gap-7 border-2 border-text-ternary rounded-xl items-center justify-between"
          data-nosnippet
        >
          <p className="text-base text-text-ternary select-none">Phone</p>
          <div
            onClick={() => {
              if (phone || isLoading) return;
              setShowCaptcha(true);
            }}
          >
            <Tooltip.Provider>
              <Tooltip.Root
                trackCursorAxis="x"
                disabled={isLoading || showCaptcha || !!phone}
              >
                <Tooltip.Trigger
                  className="w-full text-left"
                  render={<div />}
                  delay={100}
                >
                  <div
                    className={`flex flex-row gap-7 items-center ${phone && !isLoading ? "" : "cursor-pointer"}`}
                  >
                    <p
                      className={`text-lg text-text-primary ${phone && !isLoading ? "" : error && !isLoading ? "" : "blur-xs select-none"}`}
                    >
                      {phone
                        ? parsePhoneNumber(phone)?.formatInternational()
                        : (error ?? "+91 00000 00000")}
                    </p>
                    <a
                      className={`${phone && !isLoading ? "bg-primary-blue hover:bg-primary-blue/90" : error && !isLoading ? "bg-primary-red hover:bg-primary-red/90" : "bg-primary-orange hover:bg-primary-orange/90"} w-10.5 h-10.5 rounded-lg flex flex-row justify-center items-center select-none cursor-pointer z-2`}
                      rel="noopener"
                      href={
                        phone && !isLoading ? `${"tel:" + phone}` : undefined
                      }
                    >
                      {isLoading ? (
                        <Loader
                          size={24}
                          className="text-white animate-[spin_1.2s_linear_infinite]"
                        />
                      ) : phone ? (
                        <ArrowRight size={24} className="text-white" />
                      ) : error ? (
                        <X size={24} className="text-white" />
                      ) : (
                        <Lock size={24} className="text-white" />
                      )}
                    </a>
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner side="top" sideOffset={8}>
                    <Tooltip.Popup className="relative rounded-md bg-text-primary px-3 py-2 text-sm text-white shadow-lg">
                      {error
                        ? "Click to retry"
                        : "Click to reveal contact number"}
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-full -translate-x-1/2 h-0 w-0 border-x-[6px] border-x-transparent border-t-[6px] border-t-text-primary"
                      />
                    </Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
          </div>
        </div>

        {/* Mobile Only */}
        <div
          className="w-full py-3.5 px-4 flex xl:hidden flex-row gap-7 border border-text-ternary rounded-lg items-center"
          data-nosnippet
        >
          <div className="flex flex-col w-full">
            <p className="mr-auto text-xs text-text-ternary select-none">
              Phone
            </p>
            <p
              className={`text-base text-text-primary ${phone && !isLoading ? "" : error && !isLoading ? "" : "blur-xs select-none"}`}
            >
              {phone
                ? parsePhoneNumber(phone)?.formatInternational()
                : (error ?? "+91 00000 00000")}
            </p>
          </div>
          <a
            className={`${phone && !isLoading ? "bg-primary-blue hover:bg-primary-blue/90" : error && !isLoading ? "bg-primary-red hover:bg-primary-red/90" : "bg-primary-orange hover:bg-primary-orange/90"} w-11 h-9 rounded-lg flex flex-row justify-center items-center select-none cursor-pointer z-2`}
            rel="noopener"
            href={phone && !isLoading ? `${"tel:" + phone}` : undefined}
            onClick={() => {
              if (phone || isLoading) return;
              setShowCaptcha(true);
            }}
          >
            {isLoading ? (
              <Loader
                size={16}
                className="text-white animate-[spin_1.2s_linear_infinite]"
              />
            ) : phone ? (
              <ArrowRight size={16} className="text-white" />
            ) : error ? (
              <X size={16} className="text-white" />
            ) : (
              <Lock size={16} className="text-white" />
            )}
          </a>
        </div>

        {list.map((item, index) => (
          <ContactCard
            caption={item.captionText}
            previewText={item.previewText}
            url={item.url}
            key={index}
          />
        ))}
      </div>
    </section>
  );
}
