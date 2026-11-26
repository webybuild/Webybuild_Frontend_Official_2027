import Image from "next/image";

const solutions = [
  {
    number: "01",
    title: "BUILD",
    description: "Get a website that fits your business and goals.",
  },
  {
    number: "02",
    title: "MODIFY",
    description: "Fix, improve, or redesign your existing website.",
  },
  {
    number: "03",
    title: "ADD",
    description: "Add useful tools and features that make your work easier.",
  },
];

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative w-full overflow-hidden border-t-[5px] border-[#ff4b0b] bg-[#fbf7f2] text-black"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-9 px-[6%] py-10 min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-9 min-[900px]:py-12 min-[1200px]:gap-12 min-[1200px]:px-[5.5%] min-[1200px]:py-14">
        {/* LEFT COLUMN */}
        <div className="min-w-0">
          <div className="mb-7 min-[900px]:mb-6">
            <span className="font-anton text-[12px] uppercase tracking-wide min-[900px]:text-[13px]">
              Our Solutions
            </span>

            <h2
              id="solutions-heading"
              className="mt-2 font-anton text-[clamp(44px,7vw,64px)] uppercase leading-[0.95] tracking-[-1.5px] min-[900px]:text-[clamp(48px,5vw,64px)] min-[1200px]:text-[68px]"
            >
              What We Do
            </h2>
          </div>

          {/* SOLUTION ROWS */}
          <div className="w-full">
            {solutions.map((solution) => (
              <a
                key={solution.number}
                href="#contact"
                className="group grid grid-cols-[32px_minmax(112px,0.8fr)_minmax(0,1.2fr)] items-center gap-2 border-b border-black/10 py-[17px] transition-colors duration-300 min-[500px]:grid-cols-[40px_minmax(125px,0.8fr)_minmax(0,1.2fr)] min-[500px]:gap-3 min-[900px]:py-[15px] min-[1200px]:py-[17px]"
              >
                {/* NUMBER */}
                <span className="font-anton text-[15px] text-black/40 min-[500px]:text-[17px]">
                  {solution.number}
                </span>

                {/* TITLE */}
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span className="font-anton text-[25px] uppercase leading-none tracking-[-0.5px] transition-colors duration-300 group-hover:text-[#ff4b0b] min-[500px]:text-[29px] min-[1200px]:text-[30px]">
                    {solution.title}
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-[19px] leading-none transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4b0b]"
                  >
                    ↗
                  </span>
                </span>

                {/* DESCRIPTION */}
                <span className="max-w-[230px] text-[12px] leading-[1.45] text-[#171717] min-[500px]:text-[13px] min-[900px]:text-[12px] min-[1200px]:text-[13px]">
                  {solution.description}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex min-w-0 flex-col">
          <p className="max-w-[440px] text-[16px] leading-[1.45] tracking-[-0.2px] text-[#171717] min-[500px]:text-[18px] min-[900px]:text-[16px] min-[1200px]:text-[18px]">
            Practical website solutions to help your business get more
            customers, work smarter, and grow faster.
          </p>

          {/* LAPTOP IMAGE */}
          <div className="relative mt-6 aspect-[1.75/1] w-full overflow-hidden rounded-[18px] bg-[#123448] min-[900px]:mt-6 min-[1200px]:mt-7">
            <Image
              src="/images/solutions-laptop.png"
              alt="Modern laptop with a dark screen and orange lighting"
              fill
              sizes="(max-width: 899px) 88vw, (max-width: 1199px) 43vw, 40vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
