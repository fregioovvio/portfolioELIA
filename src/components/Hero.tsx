import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projects } from '../utils/projectData';

export function Hero() {
  const navigate = useNavigate();
  const [activeProject, setActiveProject] = useState(projects[0]);
  const [centeredIndex, setCenteredIndex] = useState(0);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [imageAspectRatio, setImageAspectRatio] = useState(1);
  const isScrollingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Triple the projects for seamless infinite scroll
  const repeatedProjects = [...projects, ...projects, ...projects];

  useEffect(() => {
    // Initially scroll to the middle section
    if (containerRef.current && projectRefs.current[projects.length]) {
      const middleElement = projectRefs.current[projects.length];
      if (middleElement) {
        const yOffset = -window.innerHeight / 2 + middleElement.offsetHeight / 2;
        const y = middleElement.offsetTop + yOffset;
        window.scrollTo({ top: y, behavior: 'instant' });
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const viewportCenter = window.innerHeight / 2;
      
      let closestIndex = 0;
      let closestDistance = Infinity;

      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const elementCenter = rect.top + rect.height / 2;
          const distance = Math.abs(elementCenter - viewportCenter);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        }
      });

      setCenteredIndex(closestIndex);
      const originalIndex = closestIndex % projects.length;
      setActiveProject(projects[originalIndex]);

      // Check if we need to loop
      const totalProjects = repeatedProjects.length;
      
      // If we're in the first section (scrolling up past start)
      if (closestIndex < projects.length / 2) {
        isScrollingRef.current = true;
        const targetIndex = closestIndex + projects.length;
        const targetElement = projectRefs.current[targetIndex];
        
        if (targetElement) {
          const yOffset = -window.innerHeight / 2 + targetElement.offsetHeight / 2;
          const y = targetElement.offsetTop + yOffset;
          window.scrollTo({ top: y, behavior: 'instant' });
          setCenteredIndex(targetIndex);
        }
        
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 50);
      }
      // If we're in the last section (scrolling down past end)
      else if (closestIndex >= totalProjects - projects.length / 2) {
        isScrollingRef.current = true;
        const targetIndex = closestIndex - projects.length;
        const targetElement = projectRefs.current[targetIndex];
        
        if (targetElement) {
          const yOffset = -window.innerHeight / 2 + targetElement.offsetHeight / 2;
          const y = targetElement.offsetTop + yOffset;
          window.scrollTo({ top: y, behavior: 'instant' });
          setCenteredIndex(targetIndex);
        }
        
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 50);
      }
    };

    handleScroll(); // Initial call
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [repeatedProjects.length]);

  // Calculate aspect ratio when active project changes
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      setImageAspectRatio(ratio);
    };
    img.src = activeProject.image;
  }, [activeProject]);

  return (
    <section ref={containerRef} className="min-h-screen relative px-12 py-24 flex items-center justify-center">
      {/* Name/Logo - Top Left */}
      <div className="fixed top-8 left-8 z-50">
        <p className="tracking-wider text-sm" style={{ fontWeight: 700 }}>Elia Miodini</p>
      </div>

      {/* Main Text Content - Full Width */}
      <div className="w-full space-y-1">
        {repeatedProjects.map((project, index) => (
          <div
            key={`${project.id}-${index}`}
            ref={(el) => (projectRefs.current[index] = el)}
            onClick={() => navigate(`/project/${project.id}`)}
            className="block w-full text-center cursor-pointer"
          >
            <h1 
              className={`tracking-tighter leading-[0.9] transition-all duration-300 text-[12vw] ${ centeredIndex === index ? 'blur-md' : 'blur-none'
              }`} 
              style={{ fontWeight: 700 }}
            >
              {project.title}
            </h1>
          </div>
        ))}
      </div>

      {/* Image Preview - Fixed Bottom Right */}
      <div 
        className="fixed bottom-8 right-8 bg-white overflow-hidden group z-50"
        style={{
          width: imageAspectRatio >= 1 ? '400px' : `${320 * imageAspectRatio}px`,
          height: imageAspectRatio >= 1 ? `${400 / imageAspectRatio}px` : '320px',
          maxWidth: '500px',
          maxHeight: '500px'
        }}
      >
        <ImageWithFallback
          src={activeProject.image}
          alt={activeProject.title}
          className="w-full h-full object-cover grayscale transition-all duration-500"
        />
        <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
      </div>
    </section>
  );
}