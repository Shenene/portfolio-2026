function SiteFooter() {
  return (
    <footer className="bg-navy px-6 text-ivory md:px-8">
      <div className="mx-auto flex w-full max-w-360 flex-col items-start gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">© {new Date().getFullYear()} Shenene Carstens - All rights reserved</p>

        <nav aria-label="Social profiles" className="flex items-center gap-6">
          <a href="https://github.com/Shenene" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="m-1.5 inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <img src="/icons/github.svg" alt="" width={32} height={32} className="block h-8 w-8 object-contain" />
          </a>

          <a href="https://www.linkedin.com/in/shenenecarstens/" target="_blank" rel="noopener noreferrer" aria-label="linkedIn profile" className="m-1.5 inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <img src="/icons/linkedin.svg" alt="" width={32} height={32} className="block h-8 w-8 object-contain" />
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default SiteFooter;
