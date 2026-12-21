function SiteHeader() {
  return (
    <header className="bg-navy px-6 text-ivory md:px-8">
      <div className="mx-auto flex w-full max-w-360 flex-col gap-3 py-5 md:min-h-20 md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
        <a href="/" className="font-heading text-2xl font-bold leading-tight tracking-tight text-ivory no-underline sm:text-[2rem]">
          Shenene Carstens
        </a>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-x-10">
            <li>
              <a href="/" className="border-b border-gold pb-1 text-sm text-gold transition-colors hover:text-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Home
              </a>
            </li>
            <li>
              <a href="/#about" className="text-sm text-ivory transition-colors hover:text-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                About
              </a>
            </li>
            <li>
              <a href="/#projects" className="text-sm text-ivory transition-colors hover:text-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Projects
              </a>
            </li>
            <li>
              <a href="/#contact" className="text-sm text-ivory transition-color hover:text-light-gold focus-visible:outline-2 focus-visible: outline-offset-4 focus-visible:outline-gold">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
