import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedWork() {
  return (
    <section className="min-h-screen py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Text Block 1 */}
        <div className="text-center mb-32">
          <h2 className="tracking-tighter leading-none mb-8">
            SELECTED
            <br />
            WORK
          </h2>
          <div className="w-16 h-0.5 bg-black mx-auto"></div>
        </div>

        {/* Large Image 1 - Offset Left */}
        <div className="relative mb-48 max-w-5xl">
          <div className="aspect-[4/3] border border-black overflow-hidden relative group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1533135091724-62cc5402aa20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpY3xlbnwxfHx8fDE3NjM5NTgwOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Geometric Forms"
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
          </div>
          <div className="absolute -bottom-12 right-0 bg-white border border-black px-8 py-6 group hover:bg-black hover:text-white transition-colors duration-300">
            <span className="tracking-widest">01</span>
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 blur-xl transition-all duration-300"></div>
          </div>
        </div>

        {/* Text Block 2 */}
        <div className="text-center my-48">
          <h3 className="tracking-tight leading-tight max-w-3xl mx-auto">
            EXPLORING THE INTERSECTION
            <br />
            OF FORM AND FUNCTION
          </h3>
        </div>

        {/* Large Image 2 - Offset Right */}
        <div className="relative mb-48 max-w-5xl ml-auto">
          <div className="aspect-[3/4] border border-black overflow-hidden relative group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZ3xlbnwxfHx8fDE3NjM5MjcxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Urban Structure"
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
          </div>
          <div className="absolute -bottom-12 left-0 bg-white border border-black px-8 py-6 group hover:bg-black hover:text-white transition-colors duration-300">
            <span className="tracking-widest">02</span>
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 blur-xl transition-all duration-300"></div>
          </div>
        </div>

        {/* Large Image 3 - Center Large */}
        <div className="relative mb-48">
          <div className="aspect-[16/9] border border-black overflow-hidden relative group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1520529890308-f503006340b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2Mzg4ODE0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Minimal Architecture"
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
          </div>
          <div className="absolute -bottom-12 right-1/2 translate-x-1/2 bg-white border border-black px-8 py-6 group hover:bg-black hover:text-white transition-colors duration-300">
            <span className="tracking-widest">03</span>
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 blur-xl transition-all duration-300"></div>
          </div>
        </div>

        {/* Text Block 3 */}
        <div className="text-center my-48">
          <h3 className="tracking-tight leading-tight max-w-3xl mx-auto">
            CLARITY THROUGH
            <br />
            REDUCTION
          </h3>
        </div>

        {/* Overlapping Images */}
        <div className="relative h-[800px] mb-48">
          <div className="absolute top-0 left-[10%] w-[45%] aspect-square border border-black overflow-hidden z-10 group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1738003667850-a2fb736e31b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWdufGVufDF8fHx8MTc2MzkyNTg1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Typography"
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
          </div>
          <div className="absolute bottom-0 right-[10%] w-[45%] aspect-square border border-black overflow-hidden z-20 group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1617214922084-5db8d3c3df5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYzOTM3NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Minimal Space"
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500"></div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black px-12 py-8 z-30 group hover:bg-black hover:text-white transition-colors duration-300">
            <span className="tracking-widest">04 / 05</span>
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 blur-xl transition-all duration-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
