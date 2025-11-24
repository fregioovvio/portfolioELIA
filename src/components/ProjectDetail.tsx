import { useParams, useNavigate } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import { projects } from '../utils/projectData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === Number(id));
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isScrollingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4" style={{ fontWeight: 700 }}>PROJECT NOT FOUND</h1>
          <button
            onClick={() => navigate('/')}
            className="border border-black px-6 py-3 hover:bg-black hover:text-white transition-all duration-300"
          >
            RETURN HOME
          </button>
        </div>
      </div>
    );
  }

  // Triple the images for seamless infinite scroll
  const repeatedImages = [...project.images, ...project.images, ...project.images];

  // Navigation functions
  const handlePreviousProject = () => {
    const currentIndex = projects.findIndex((p) => p.id === project.id);
    const previousIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    navigate(`/project/${projects[previousIndex].id}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNextProject = () => {
    const currentIndex = projects.findIndex((p) => p.id === project.id);
    const nextIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    navigate(`/project/${projects[nextIndex].id}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    // Initially scroll to the middle section
    if (containerRef.current && imageRefs.current[project.images.length]) {
      const middleElement = imageRefs.current[project.images.length];
      if (middleElement) {
        window.scrollTo({ top: middleElement.offsetTop, behavior: 'instant' });
      }
    }
  }, [project.images.length]);

  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const scrollPosition = window.scrollY;
      const totalImages = repeatedImages.length;

      // Calculate which image section we're closest to
      let closestIndex = 0;
      let closestDistance = Infinity;

      imageRefs.current.forEach((ref, index) => {
        if (ref) {
          const distance = Math.abs(ref.offsetTop - scrollPosition);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        }
      });

      // If we're in the first section (scrolling up past start)
      if (closestIndex < project.images.length / 2) {
        isScrollingRef.current = true;
        const targetIndex = closestIndex + project.images.length;
        const targetElement = imageRefs.current[targetIndex];
        
        if (targetElement) {
          window.scrollTo({ top: targetElement.offsetTop, behavior: 'instant' });
        }
        
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 50);
      }
      // If we're in the last section (scrolling down past end)
      else if (closestIndex >= totalImages - project.images.length / 2) {
        isScrollingRef.current = true;
        const targetIndex = closestIndex - project.images.length;
        const targetElement = imageRefs.current[targetIndex];
        
        if (targetElement) {
          window.scrollTo({ top: targetElement.offsetTop, behavior: 'instant' });
        }
        
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 50);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [repeatedImages.length, project.images.length]);

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Name/Logo - Top Left - Clickable to return home */}
      <button 
        onClick={() => navigate('/')}
        className="fixed top-8 left-8 z-50 tracking-wider text-sm hover:opacity-60 transition-opacity duration-300"
        style={{ fontWeight: 700 }}
      >
        Elia Miodini
      </button>

      {/* Fixed Title at Top */}
      <div className="fixed top-12 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="text-center">
          <h1 className="tracking-tighter text-6xl mb-2" style={{ fontWeight: 700 }}>
            {project.title}
          </h1>
          <p className="text-sm tracking-wider">{project.year}</p>
          <p className="text-sm tracking-wider">{project.category}</p>
        </div>
      </div>

      {/* Full Page Images */}
      <div className="px-4 pt-4 pb-4">
        {repeatedImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            ref={(el) => (imageRefs.current[index] = el)}
            className="w-full h-screen flex items-center justify-center bg-white mb-4 last:mb-0"
          >
            <ImageWithFallback
              src={image}
              alt={`${project.title} - Image ${(index % project.images.length) + 1}`}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={handlePreviousProject}
        className="fixed bottom-8 left-8 z-50 tracking-wider text-sm hover:opacity-60 transition-opacity duration-300"
        style={{ fontWeight: 700 }}
      >
        Previous project
      </button>
      <button
        onClick={handleNextProject}
        className="fixed bottom-8 right-8 z-50 tracking-wider text-sm hover:opacity-60 transition-opacity duration-300"
        style={{ fontWeight: 700 }}
      >
        Next project
      </button>
    </div>
  );
}