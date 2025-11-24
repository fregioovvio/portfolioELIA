export function Statement() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24 border-b border-black">
      <div className="max-w-screen-xl mx-auto">
        <div className="space-y-16">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="tracking-widest opacity-50">DESIGN STATEMENT</span>
            <blockquote className="space-y-8">
              <p className="tracking-wide leading-relaxed opacity-90">
                "The designer's task is not to give form to content, but to give content form. 
                The content must be allowed to speak for itself, clearly and without ambiguity."
              </p>
            </blockquote>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-black pt-16">
            <div className="space-y-4">
              <div className="text-center">
                <div className="tracking-tighter opacity-90">1950s</div>
                <div className="tracking-widest opacity-50 mt-2">ORIGIN</div>
              </div>
              <p className="tracking-wide leading-relaxed opacity-70 text-center">
                Swiss Design emerged from the International Typographic Style movement
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="tracking-tighter opacity-90">Grid System</div>
                <div className="tracking-widest opacity-50 mt-2">FOUNDATION</div>
              </div>
              <p className="tracking-wide leading-relaxed opacity-70 text-center">
                Mathematical precision through modular grid structures
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="tracking-tighter opacity-90">Sans Serif</div>
                <div className="tracking-widest opacity-50 mt-2">TYPOGRAPHY</div>
              </div>
              <p className="tracking-wide leading-relaxed opacity-70 text-center">
                Clean typefaces emphasizing legibility and neutrality
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
