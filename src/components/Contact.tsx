export function Contact() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center border-t border-black">
      <div className="max-w-4xl w-full space-y-24">
        <div className="space-y-12">
          <h2 className="tracking-tighter leading-none">
            GET IN
            <br />
            TOUCH
          </h2>
          <div className="w-16 h-0.5 bg-black mx-auto"></div>
        </div>

        <div className="space-y-12">
          <div className="space-y-4">
            <span className="tracking-widest opacity-50">EMAIL</span>
            <a
              href="mailto:hello@portfolio.com"
              className="block tracking-wide hover:opacity-50 transition-opacity relative group"
            >
              hello@portfolio.com
              <span className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 blur-xl transition-all duration-300"></span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-2xl mx-auto">
            <div className="space-y-4">
              <span className="tracking-widest opacity-50">LOCATION</span>
              <p className="tracking-wide">Zürich, CH</p>
            </div>
            <div className="space-y-4">
              <span className="tracking-widest opacity-50">AVAILABILITY</span>
              <p className="tracking-wide">Open</p>
            </div>
            <div className="space-y-4">
              <span className="tracking-widest opacity-50">YEAR</span>
              <p className="tracking-wide">2024</p>
            </div>
          </div>

          <div className="flex justify-center gap-8 pt-8">
            {['Instagram', 'LinkedIn', 'Behance'].map((social) => (
              <a
                key={social}
                href="#"
                className="tracking-wide hover:opacity-50 transition-opacity relative group"
              >
                {social}
                <span className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 blur-xl transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-black">
          <p className="tracking-wide opacity-50">© 2024 Portfolio. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
