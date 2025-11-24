import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProjectGrid() {
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1533135091724-62cc5402aa20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpY3xlbnwxfHx8fDE3NjM5NTgwOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'GEOMETRIC FORMS',
      year: '2024',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZ3xlbnwxfHx8fDE3NjM5MjcxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'URBAN STRUCTURE',
      year: '2024',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1738003667850-a2fb736e31b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWdufGVufDF8fHx8MTc2MzkyNTg1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'TYPE SPECIMEN',
      year: '2023',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1617214922084-5db8d3c3df5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYzOTM3NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'MINIMAL SPACE',
      year: '2023',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1515895309288-a3815ab7cf81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMHRleHR1cmV8ZW58MXx8fHwxNzYzOTA0NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'MATERIAL STUDY',
      year: '2023',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1520529890308-f503006340b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2Mzg4ODE0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'GRID SYSTEMS',
      year: '2024',
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-black">
      <div className="max-w-7xl mx-auto">
        {/* Text Header */}
        <div className="text-center mb-24">
          <h2 className="tracking-tighter leading-none mb-8">
            ALL
            <br />
            PROJECTS
          </h2>
          <div className="w-16 h-0.5 bg-black mx-auto"></div>
        </div>

        {/* Regular Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-black">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="relative border-r border-b border-black aspect-square group overflow-hidden"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center">
                <span className="tracking-widest opacity-50 mb-4">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="tracking-tight mb-2">{project.title}</h3>
                <span className="tracking-widest opacity-50">{project.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
