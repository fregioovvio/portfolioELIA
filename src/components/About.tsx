export function About() {
  const principles = [
    {
      number: '01',
      title: 'Clarity',
      description: 'Communication must be direct and unambiguous. Visual noise is eliminated.',
    },
    {
      number: '02',
      title: 'Objectivity',
      description: 'Design solutions emerge from content requirements, not subjective decoration.',
    },
    {
      number: '03',
      title: 'Function',
      description: 'Every element serves a purpose. Form follows systematic organization.',
    },
    {
      number: '04',
      title: 'Grid',
      description: 'Modular systems create coherence and enable flexible, rational layouts.',
    },
    {
      number: '05',
      title: 'Typography',
      description: 'Type is the primary visual tool. Hierarchy through scale, weight, position.',
    },
    {
      number: '06',
      title: 'Reduction',
      description: 'Complexity is reduced to essential elements. Less, but better.',
    },
  ];

  return (
    <section id="about" className="min-h-screen px-6 py-24 border-b border-black">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-8">
              <div>
                <span className="tracking-widest opacity-50">01 — ABOUT</span>
                <h2 className="mt-6 tracking-tighter leading-none">
                  Focused on
                  <br />
                  clarity and
                  <br />
                  precision
                </h2>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-0.5 bg-black"></div>
                <p className="tracking-wide leading-relaxed opacity-70">
                  A multidisciplinary designer working within the tradition of Swiss modernism—
                  prioritizing systematic thinking, typographic rigor, and functional minimalism.
                </p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-6">
              <span className="tracking-widest opacity-50">PHILOSOPHY</span>
              <p className="tracking-wide leading-relaxed">
                The practice is built on the conviction that design should communicate, not decorate. 
                Every project begins with understanding the content structure and functional requirements, 
                then develops a systematic visual language to serve those needs.
              </p>
              <p className="tracking-wide leading-relaxed opacity-70">
                Work spans print, digital, and spatial environments—always maintaining a rigorous 
                approach to grid systems, typographic hierarchy, and reduction to essential forms.
              </p>
            </div>

            <div className="border-t border-black pt-12 space-y-8">
              <span className="tracking-widest opacity-50">PRINCIPLES</span>
              <div className="space-y-0">
                {principles.map((principle, index) => (
                  <div
                    key={principle.number}
                    className="border-t border-black first:border-0 py-8 hover:bg-black hover:text-white transition-all duration-300 group px-6 -mx-6"
                  >
                    <div className="grid grid-cols-12 gap-6">
                      <div className="col-span-2">
                        <span className="tracking-tighter opacity-30 group-hover:opacity-50">
                          {principle.number}
                        </span>
                      </div>
                      <div className="col-span-10 space-y-2">
                        <h3 className="tracking-wide">{principle.title}</h3>
                        <p className="tracking-wide opacity-70 leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 blur-2xl transition-all duration-500 pointer-events-none"></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-black pt-12">
              <span className="tracking-widest opacity-50">EXPERTISE</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {[
                  'Visual Identity Systems',
                  'Editorial Design',
                  'Typography & Type Design',
                  'Grid System Development',
                  'Information Design',
                  'Environmental Graphics',
                  'Interface Design',
                  'Design Research',
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="border-t border-black pt-4"
                  >
                    <span className="tracking-wide">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}