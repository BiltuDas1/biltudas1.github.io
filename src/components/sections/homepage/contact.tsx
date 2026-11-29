import { ArrowRight, Lock, X } from "lucide-react";
import ContactCard from "../../ui/homepage/contactcard";
import type { ContactCardType } from "../../../types/contactcard";

type ContactProps = {
  list: ContactCardType[];
};

export default function Contact({ list }: ContactProps) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <h1 className="font-quicksand font-bold text-4xl text-text-primary">
          Contact
        </h1>
        <hr className="w-full border-text-secondary" />
      </div>
      <div className="w-full font-saira flex flex-col gap-4">
        <ContactCard
          caption="E-mail"
          previewText="hello@biswajitdas.in"
          url="mailto:hello@biswajitdas.in"
        />
        <div
          className="w-full py-6 px-8 flex flex-row gap-7 border-2 border-text-ternary rounded-xl items-center"
          data-nosnippet
        >
          <p className="mr-auto text-base text-text-ternary select-none">
            Phone
          </p>
          <p className="text-lg text-text-primary blur-xs select-none">
            +91 00000 00000
          </p>
          <button className="bg-primary-orange w-11 h-11 rounded-lg flex flex-row justify-center items-center select-none">
            <Lock size={24} className="text-white" />
          </button>
          {/* <button className="bg-primary-red w-11 h-11 rounded-lg flex flex-row justify-center items-center select-none">
            <X size={24} className="text-white" />
          </button> */}
          {/* <button className="bg-primary-blue w-11 h-11 rounded-lg flex flex-row justify-center items-center select-none">
            <ArrowRight size={24} className="text-white" />
          </button> */}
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
