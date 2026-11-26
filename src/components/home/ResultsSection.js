export default function ResultsSection() {
  const results = [
    {
      value: "+62%",
      label: "More Enquiries",
    },
    {
      value: "+45%",
      label: "More Customers",
    },
    {
      value: "-70%",
      label: "Less Manual Work",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#ff4b0b] via-[#ff3d08] to-[#f93805] text-white">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-[6%] py-12 min-[700px]:grid-cols-[1fr_2fr] min-[700px]:gap-x-8 min-[900px]:grid-cols-[0.75fr_2.4fr_4.2fr] min-[900px]:gap-8 min-[900px]:py-10 min-[1200px]:px-[5.5%]">
        {/* Section Label */}
        <div className="min-[700px]:col-span-2 min-[900px]:col-span-1 min-[900px]:self-start min-[900px]:pt-3">
          <span className="font-anton text-[12px] uppercase tracking-[0.04em] text-[#171717] min-[900px]:text-[13px]">
            The Result
          </span>
        </div>

        {/* Main Heading */}
        <div className="min-w-0">
          <h2 className="font-anton text-[clamp(38px,5.2vw,68px)] uppercase leading-[0.91] tracking-[-1.5px]">
            A Website That
            <br />
            Works For
            <br />
            <span className="text-[#ffd1bd]">Your Business.</span>
          </h2>
        </div>

        {/* Results / Statistics */}
        <div className="grid grid-cols-3 items-center min-[700px]:col-span-2 min-[900px]:col-span-1 min-[900px]:ml-2">
          {results.map((item, index) => (
            <div
              key={item.label}
              className={`flex min-w-0 flex-col justify-center px-2 min-[500px]:px-4 min-[900px]:px-5 ${
                index !== 0 ? "border-l border-white/50" : ""
              }`}
            >
              <span className="font-anton text-[clamp(27px,4.2vw,48px)] leading-none tracking-[-1px] min-[1200px]:text-[clamp(36px,4vw,54px)]">
                {item.value}
              </span>

              <span className="mt-2 font-anton text-[clamp(8px,1vw,12px)] uppercase leading-[1.3] tracking-wide text-white/95 min-[900px]:text-[10px] min-[1200px]:text-[11px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
