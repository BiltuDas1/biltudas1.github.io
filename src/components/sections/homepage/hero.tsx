type HeroProps = {
  heading: string;
  description: string;
  btn1_caption: string;
  btn2_caption: string;
  btn1_url: string;
  btn2_url: string;
};

export default function Hero({
  heading,
  description,
  btn1_caption,
  btn1_url,
  btn2_caption,
  btn2_url,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="py-6 xl:py-24 w-full xl:w-190 xl:h-133 flex flex-col gap-6 xl:gap-8"
    >
      <h1 className="font-quicksand font-bold text-4xl xl:text-7xl text-text-primary">
        {heading}
      </h1>
      <p className="font-saira font-normal text-base xl:text-lg text-text-secondary w-full xl:w-140">
        {description}
      </p>
      <div className="font-quicksand font-bold text-lg flex flex-row justify-center xl:justify-start gap-3 select-none">
        <a
          className="px-4 xl:px-5 py-2 xl:py-3 bg-primary-blue rounded-sm text-white text-base cursor-pointer hover:bg-primary-blue/90 flex flex-row justify-center items-center"
          rel="noopener"
          href={btn1_url.length ? btn1_url : undefined}
        >
          {btn1_caption}
        </a>
        <a
          className="px-4 xl:px-5 py-2 xl:py-3 border border-secondary-light rounded-sm text-text-primary text-base cursor-pointer hover:border-secondary-light/60 flex flex-row justify-center items-center"
          rel="noopener"
          href={btn2_url.length ? btn2_url : undefined}
        >
          {btn2_caption}
        </a>
      </div>
    </section>
  );
}
