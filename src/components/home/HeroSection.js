import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-[1370px]:h-[clamp(650px,42vw,750px)] min-[900px]:max-[1369px]:h-[600px] max-[899px]:h-auto overflow-x-clip overflow-y-visible bg-[#fbf7f2] text-black"
    >
      {/* ================= DESKTOP VISUAL ================= */}

      <div className="pointer-events-none absolute top-[70px] bottom-0 right-0 hidden w-[48%] min-[900px]:block">
        <div
          className="absolute inset-0"
          style={{
            left: "17%",
            width: "115%",
            backgroundColor: "#123448",
            borderTopLeftRadius: "90px",
            transform: "skewX(-14deg)",
            transformOrigin: "top left",
          }}
        />
      </div>

      {/* Desktop Portrait */}
      <div className="pointer-events-none absolute right-0 bottom-0 z-[30] hidden w-[55%] min-[1200px]:max-[1369px]:w-[52%] max-[1199px]:w-[58%] aspect-[6/5] min-[900px]:block">
        <Image
          src="/images/hero-portrait.png"
          alt="WebyBuild creative professional"
          fill
          priority
          sizes="(max-width: 1199px) 58vw, (max-width: 1369px) 52vw, 55vw"
          className="object-contain object-bottom min-[1750px]:scale-[0.95] min-[1750px]:origin-bottom"
        />
      </div>

      {/* Desktop Founder Identity */}
      <div className="pointer-events-none absolute right-[5%] bottom-[5%] z-[40] hidden min-[900px]:block">
        <div className="flex flex-col items-end">
          <span className="font-anton text-[clamp(30px,3.8vw,56px)] uppercase leading-[0.9] tracking-[-1.5px] text-white">
            HARSH J.
          </span>

          <span className="mt-3 h-[3px] w-12 bg-[#ff4b0b]" />

          <span className="mt-2 font-anton text-[10px] uppercase tracking-[0.24em] text-white/65">
            Founder of WebyBuild
          </span>
        </div>
      </div>

      {/* ================= DESKTOP CONTENT ================= */}

      <div className="relative z-10 hidden min-[900px]:flex h-full items-center px-6 md:px-[6%] py-14 md:py-12">
        <div className="w-full min-[900px]:w-[53%] min-[1200px]:w-[52%] min-[1536px]:w-[49%] max-[1199px]:w-[53%]">
          <div className="mb-8 max-[1199px]:mb-6 flex items-center gap-5">
            <span className="h-[4px] w-12 shrink-0 bg-[#ff4b0b]" />
            <span className="font-anton text-sm uppercase tracking-wide md:text-base">
              Website Solutions For Businesses
            </span>
          </div>

          <h1
            className="
              font-anton
              text-[clamp(38px,10vw,68px)]
              min-[900px]:max-[1199px]:text-[clamp(39px,3.9vw,47px)]
              min-[1200px]:max-[1369px]:text-[clamp(45px,4.2vw,59px)]
              min-[1370px]:max-[1535px]:text-[clamp(42px,3.8vw,56px)]
              min-[1536px]:max-[1749px]:text-[clamp(58px,5.2vw,80px)]
              min-[1750px]:text-[clamp(58px,6.2vw,110px)]
              uppercase
              leading-[1.1]
              tracking-[-1.5px]
            "
          >
            Turn Your Website
            <br />
            Into A Real
            <br />
            <span className="text-[#ff4b0b]">Growth Tool.</span>
          </h1>

          <p className="mt-7 max-[1199px]:mt-6 max-w-[610px] md:max-[1535px]:max-w-[640px] max-[1199px]:max-w-[460px] text-[17px] leading-[1.5] text-[#171717] md:text-[19px] md:max-[1535px]:text-[16px]">
            Build a new website, improve your existing one, or add useful tools
            that bring you more customers, save time, and grow your business.
          </p>

          <div className="mt-8 max-[1199px]:mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#ff4b0b] bg-[#ff4b0b] px-9 py-4 font-anton text-base uppercase !text-white transition-all duration-300 hover:border-black hover:bg-black hover:!text-white"
            >
              Get Started <span>↗</span>
            </a>

            <a
              href="#solutions"
              className="inline-flex items-center justify-center rounded-xl border-2 border-black bg-transparent px-8 py-[14px] font-anton text-base uppercase !text-black transition-all duration-300 hover:border-[#ff4b0b] hover:bg-[#ff4b0b] hover:!text-white"
            >
              Explore Solutions
            </a>
          </div>
        </div>
      </div>

      {/* ================= MOBILE / TABLET DESIGN ================= */}

      <div className="relative min-[900px]:hidden overflow-hidden">
        {/* Mobile Content */}
        <div className="relative z-20 px-[6%] pt-10 min-[600px]:pt-12 text-center">
          {/* Eyebrow */}
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-[3px] w-8 shrink-0 bg-[#ff4b0b]" />

            <span className="font-anton text-[12px] min-[500px]:text-sm uppercase tracking-[0.05em]">
              Website Solutions For Businesses
            </span>

            <span className="h-[3px] w-8 shrink-0 bg-[#ff4b0b]" />
          </div>

          {/* Mobile Heading */}
          <h1
            className="
              mx-auto
              max-w-[700px]
              font-anton
              text-[clamp(40px,10vw,48px)]
              min-[500px]:text-[clamp(48px,9vw,66px)]
              uppercase
              leading-[1.12]
              tracking-[-1.2px]
            "
          >
            Turn Your Website
            <br />
            Into A Real
            <br />
            <span className="text-[#ff4b0b]">Growth Tool.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-[520px] text-[15px] min-[500px]:text-[17px] leading-[1.7] text-[#171717]">
            Build a new website, improve your existing one, or add useful tools
            that bring you more customers, save time, and grow your business.
          </p>

          {/* Mobile CTA Buttons */}
          <div className="mx-auto mt-7 grid w-full max-w-[390px] grid-cols-2 gap-3 min-[600px]:gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#ff4b0b] bg-[#ff4b0b] px-2 font-anton text-[12px] min-[400px]:text-sm min-[600px]:text-base uppercase !text-white transition-all duration-300 hover:border-black hover:bg-black"
            >
              Get Started <span>↗</span>
            </a>

            <a
              href="#solutions"
              className="inline-flex min-h-[54px] w-full items-center justify-center rounded-xl border-2 border-black bg-transparent px-2 font-anton text-[12px] min-[400px]:text-sm min-[600px]:text-base uppercase !text-black transition-all duration-300 hover:border-[#ff4b0b] hover:bg-[#ff4b0b] hover:!text-white"
            >
              Explore Solutions
            </a>
          </div>
        </div>

        {/* ================= PORTRAIT COMPOSITION ================= */}

        <div className="relative mt-7 min-[600px]:mt-9 h-[clamp(350px,65vw,500px)] w-full overflow-hidden">
          {/* Decorative Orange Arc */}
          <div className="pointer-events-none absolute -right-[55%] top-[2%] aspect-square w-[115%] rounded-full border border-[#ff4b0b]/30" />

          {/* Navy Background, Smooth SVG Shape */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="
                M 0 215
                C 180 115, 430 45, 700 48
                C 830 48, 930 55, 1000 65
                L 1000 500
                L 0 500
                Z
              "
              fill="#123448"
            />
          </svg>

          {/* Secondary Decorative Arc */}
          <div className="pointer-events-none absolute -left-[65%] bottom-[-95%] aspect-square w-[145%] rounded-full border border-[#ff4b0b]/20" />

          {/* Portrait */}
          <div className="absolute inset-0 z-10">
            <Image
              src="/images/hero-portrait.png"
              alt="WebyBuild creative professional"
              fill
              priority
              sizes="(max-width: 899px) 90vw, 55vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* Mobile / Tablet Founder Identity */}
          <div className="pointer-events-none absolute bottom-[5%] right-[5%] z-20 min-[600px]:bottom-[6%] min-[600px]:right-[6%]">
            <div className="flex flex-col items-end">
              <span className="font-anton text-[clamp(28px,7vw,40px)] uppercase leading-[0.9] tracking-[-1px] text-white">
                HARSH J.
              </span>

              <span className="mt-2 h-[2px] w-9 bg-[#ff4b0b]" />

              <span className="mt-1.5 font-anton text-[8px] min-[600px]:text-[9px] uppercase tracking-[0.18em] text-white/70">
                Founder of WebyBuild
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
