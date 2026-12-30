const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="bg-[#292824] text-[#f5f2eb] pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-1">
            <a href="/" className="font-serif text-2xl tracking-tight text-white">
              TrendZ
            </a>
            <p className="text-xs text-[#b7b1a6] leading-relaxed mt-4 max-w-xs">
              Thoughtfully tailored essentials designed with natural fabrics and enduring silhouettes.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[2px] text-[#b7b1a6] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-[#e5dfd3]">
              <li><a href="#collections" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Women</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Men</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[2px] text-[#b7b1a6] mb-4">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-xs text-[#e5dfd3]">
              <li><a href="#collections" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] font-medium uppercase tracking-[2px] text-[#b7b1a6] mb-4">
              Newsletter
            </h4>
            <p className="text-xs text-[#b7b1a6] mb-4">
              Receive early access to seasonal edits and private releases.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex border-b border-white/30 pb-2"
            >
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
                className="bg-transparent text-xs text-white placeholder:text-[#b7b1a6] focus:outline-none w-full"
              />
              <button
                type="submit"
                className="text-[10px] uppercase tracking-[2px] text-white hover:opacity-75 transition-opacity pl-3 shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#b7b1a6]">
          <p>© {CURRENT_YEAR} TrendZ. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#collections" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#collections" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
