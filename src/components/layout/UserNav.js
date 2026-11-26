export default function UserNav() {
  const navLinks = [
    { label: "Home", href: "#home", active: true },
    { label: "Solutions", href: "#solutions", dropdown: true },
    { label: "Free Tools", href: "#tools" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="relative z-20 has-[[open]]:z-40 w-full bg-[#fbf7f2]">
      <div className="relative mx-auto flex h-[76px] w-full items-center justify-between px-[5.5%]">
        {/* WebyBuild Wordmark */}
        <a
          href="/"
          aria-label="WebyBuild Home"
          className="inline-flex shrink-0 items-center"
        >
          <span className="flex items-center font-anton text-[27px] leading-none tracking-[-0.7px] text-[#123448] max-[400px]:text-[24px]">
            WEBYBUILD
            <span className="ml-[3px] mt-[-12px] h-[6px] w-[6px] rounded-full bg-[#ff4b0b]" />
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative flex h-full items-center gap-2 whitespace-nowrap font-anton text-[15px] transition-colors duration-300 hover:text-[#ff4b0b]
                ${
                  link.active
                    ? "after:absolute after:bottom-[26px] after:left-0 after:h-[3px] after:w-full after:bg-[#ff4b0b]"
                    : ""
                }`}
            >
              {link.label}

              {link.dropdown && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 4L6 8L10 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="ml-auto flex items-center gap-3">
          {/* Let's Talk Button */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-black px-[17px] py-[11px] font-anton text-[15px] !text-white transition-colors duration-300 hover:bg-[#ff4b0b] hover:!text-white max-md:rounded-[10px] max-md:px-3.5 max-md:py-[10px] max-md:text-[12px]"
          >
            LET'S TALK
            <span className="text-lg leading-none">↗</span>
          </a>

          {/* Mobile Menu */}
          <details className="group relative md:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="flex h-[42px] w-[42px] cursor-pointer list-none flex-col items-center justify-center gap-[6px] rounded-lg border border-black/15 bg-[#fbf7f2] [&::-webkit-details-marker]:hidden"
            >
              <span className="h-[2px] w-[21px] bg-black transition-all duration-300 group-open:translate-y-[8px] group-open:rotate-45" />
              <span className="h-[2px] w-[21px] bg-black transition-all duration-300 group-open:opacity-0" />
              <span className="h-[2px] w-[21px] bg-black transition-all duration-300 group-open:-translate-y-[8px] group-open:-rotate-45" />
            </summary>

            {/* Dropdown */}
            <div className="absolute right-0 top-[54px] z-50 w-[min(280px,88vw)] rounded-2xl border border-black/10 bg-[#fbf7f2] p-3 shadow-[0_15px_45px_rgba(0,0,0,0.12)]">
              <nav className="flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-anton text-[15px] transition-colors duration-200 hover:bg-[#ff4b0b]/10 hover:text-[#ff4b0b]
                      ${link.active ? "text-[#ff4b0b]" : "text-black"}`}
                  >
                    {link.label}

                    {link.dropdown && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 4L6 8L10 4"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </a>
                ))}
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
