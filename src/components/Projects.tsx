import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  details: string;
  role: string;
  client: string;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Neue Typographie',
      category: 'Visual Identity',
      year: '2024',
      description:
        'A systematic approach to brand identity using pure geometric forms and strict grid systems.',
      details:
        'Complete visual identity system including typography, color palette, and application guidelines. The project emphasizes functional design through a modular grid structure and limited typographic hierarchy.',
      role: 'Art Direction, Design System',
      client: 'Cultural Institution',
    },
    {
      id: 2,
      title: 'Grid Systems',
      category: 'Editorial Design',
      year: '2024',
      description:
        'Publication exploring the relationship between form and function in modernist design.',
      details:
        'A 120-page publication utilizing strict columnar grids and typographic scales. The layout system demonstrates the power of constraint in creating visual hierarchy and reading rhythm.',
      role: 'Editorial Design, Typography',
      client: 'Design Publisher',
    },
    {
      id: 3,
      title: 'Helvetica Study',
      category: 'Typography',
      year: '2023',
      description:
        'Deep analysis of Swiss type design principles and their application in digital environments.',
      details:
        'Research project examining the translation of modernist typography to contemporary screen-based media while maintaining legibility and clarity across all scales.',
      role: 'Typographic Research',
      client: 'Self-Initiated',
    },
    {
      id: 4,
      title: 'Spatial Information',
      category: 'Wayfinding',
      year: '2023',
      description:
        'Environmental graphics system for a contemporary architecture exhibition.',
      details:
        'Comprehensive signage and wayfinding solution using minimal typographic elements. The system prioritizes clarity and accessibility through strategic placement and scale relationships.',
      role: 'Environmental Design',
      client: 'Architecture Museum',
    },
    {
      id: 5,
      title: 'Objective Forms',
      category: 'Visual Research',
      year: '2023',
      description:
        'Exploration of geometric reduction and visual objectivity in graphic communication.',
      details:
        'Systematic investigation into the minimum viable elements required for effective visual communication. The work strips away subjective decoration to reveal essential form.',
      role: 'Research, Documentation',
      client: 'Academic Project',
    },
    {
      id: 6,
      title: 'Digital Grids',
      category: 'Interface Design',
      year: '2024',
      description:
        'Web interface applying modular grid principles to responsive digital layouts.',
      details:
        'A digital design system that maintains typographic hierarchy and grid integrity across all viewport sizes. The interface prioritizes content clarity and systematic organization.',
      role: 'Interface Design, Development',
      client: 'Design Studio',
    },
  ];

  return (
    <section id="work" className="min-h-screen px-6 py-24 border-b border-black">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-16">
          <span className="tracking-widest opacity-50">02 — SELECTED WORK</span>
          <h2 className="mt-6 tracking-tighter leading-none">Projects</h2>
        </div>

        <div className="space-y-0">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="w-full border-t border-black last:border-b py-8 text-left hover:bg-black hover:text-white transition-all duration-300 group px-6 -mx-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
                <div className="md:col-span-1">
                  <span className="tracking-tighter opacity-30 group-hover:opacity-50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="tracking-tight group-hover:tracking-wide transition-all">
                    {project.title}
                  </h3>
                </div>
                <div className="md:col-span-3">
                  <span className="tracking-wide opacity-70">{project.category}</span>
                </div>
                <div className="md:col-span-2">
                  <span className="tracking-wide opacity-50">{project.year}</span>
                </div>
                <div className="md:col-span-1 text-right">
                  <span className="tracking-wide opacity-50 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 blur-2xl transition-all duration-500 pointer-events-none"></div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-white bg-opacity-95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-w-4xl w-full border border-black bg-white p-8 md:p-12 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-10 h-10 border border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center group"
            >
              <span className="tracking-tighter">×</span>
              <span className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 blur-xl transition-all duration-300"></span>
            </button>

            <div className="space-y-12">
              <div className="border-b border-black pb-8">
                <span className="tracking-widest opacity-50">{selectedProject.category}</span>
                <h2 className="mt-4 tracking-tighter leading-none">{selectedProject.title}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-black pb-8">
                <div>
                  <div className="tracking-widest opacity-50">YEAR</div>
                  <div className="mt-2 tracking-wide">{selectedProject.year}</div>
                </div>
                <div>
                  <div className="tracking-widest opacity-50">ROLE</div>
                  <div className="mt-2 tracking-wide">{selectedProject.role}</div>
                </div>
                <div>
                  <div className="tracking-widest opacity-50">CLIENT</div>
                  <div className="mt-2 tracking-wide">{selectedProject.client}</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="tracking-widest opacity-50">OVERVIEW</div>
                  <p className="mt-4 tracking-wide leading-relaxed opacity-70">
                    {selectedProject.description}
                  </p>
                </div>
                <div>
                  <div className="tracking-widest opacity-50">DETAILS</div>
                  <p className="mt-4 tracking-wide leading-relaxed opacity-70">
                    {selectedProject.details}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}