import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Github } from 'lucide-react';
import firstProjectScreen1 from '../../assets/1st_project_1st_image.png';
import firstProjectScreen2 from '../../assets/1st_project_2nd_image.png';
import firstProjectScreen3 from '../../assets/1st_project_3rd_image.png';
import secondProjectImage from '../../assets/2nd_project.png';
import thirdProjectImage1 from '../../assets/3rd_project_1st_image.jpeg';
import thirdProjectImage2 from '../../assets/3rd_project_2nd_image.jpeg';
import thirdProjectImage3 from '../../assets/3rd_project_3rd_image.jpeg';
import thirdProjectImage4 from '../../assets/3rd_project_4th_image.jpeg';
import fourthProjectImage from '../../assets/4th_project.png';

type Project = {
  id: number;
  type: 'mobile' | 'desktop' | 'gallery';
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  screens?: Array<{ src: string; width: number; height: number }>;
  gallery?: Array<{ src: string; width: number; height: number }>;
  image?: string;
  github: string;
  demo: string;
};

const projects: Project[] = [
  {
    id: 1,
    type: 'mobile',
    title: 'CashBook',
    subtitle: 'Personal Finance Companion',
    description: 'CashBook keeps everyday income and expenses organized with quick logging, smart summaries, and secure cloud sync.',
    technologies: ['Flutter', 'Firebase', 'Dart'],
    screens: [
      {
        src: firstProjectScreen1.src,
        width: firstProjectScreen1.width,
        height: firstProjectScreen1.height,
      },
      {
        src: firstProjectScreen2.src,
        width: firstProjectScreen2.width,
        height: firstProjectScreen2.height,
      },
      {
        src: firstProjectScreen3.src,
        width: firstProjectScreen3.width,
        height: firstProjectScreen3.height,
      },
    ],
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    type: 'desktop',
    title: 'Capcut Copilot',
    subtitle: 'Video Editing Automation Tool',
    description: 'Intelligent automation tool that edits videos in CapCut by following custom scripts, streamlining the video editing workflow with precise control.',
    technologies: ['Python', 'Playwright', 'PyQt', 'Automation'],
    image: secondProjectImage.src,
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    type: 'gallery',
    title: 'Trading Indicators',
    subtitle: 'Custom Market Analysis Tools',
    description: 'Advanced trading indicators and automated strategies for financial markets with custom scripts and backtesting capabilities.',
    technologies: ['PineScript', 'MQL5', 'Python'],
    gallery: [
      {
        src: thirdProjectImage1.src,
        width: thirdProjectImage1.width,
        height: thirdProjectImage1.height,
      },
      {
        src: thirdProjectImage2.src,
        width: thirdProjectImage2.width,
        height: thirdProjectImage2.height,
      },
      {
        src: thirdProjectImage3.src,
        width: thirdProjectImage3.width,
        height: thirdProjectImage3.height,
      },
      {
        src: thirdProjectImage4.src,
        width: thirdProjectImage4.width,
        height: thirdProjectImage4.height,
      },
    ],
    github: '#',
    demo: '#'
  },
  {
    id: 4,
    type: 'desktop',
    title: 'Orbit',
    subtitle: 'Virtual Voice Assistant',
    description: 'Intuitive virtual voice assistant offering seamless, AI-driven interaction.',
    technologies: ['React', 'TypeScript', 'Electron', 'Gemini'],
    image: fourthProjectImage.src,
    github: '#',
    demo: '#'
  }
];

export default function ProjectsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Reset gallery index when project changes
  useEffect(() => {
    setCurrentGalleryIndex(0);
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnimating]);

  const currentProject = projects[currentIndex];

  return (
    <div className="relative h-full flex flex-col items-center justify-center px-20" style={{ overflow: 'visible' }}>
      {/* Projects Heading */}
      <div className="mb-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-white text-center">My Projects</h2>
      </div>
      
      {/* Main Glass Card Container - Full Width */}
      <div className="relative w-full" style={{ overflow: 'visible' }}>
        {/* Glass Card */}
        <div className="relative backdrop-blur-xl bg-white/10 rounded-[32px] border-2 border-white/20 shadow-2xl overflow-hidden transition-all duration-300"
             style={{ 
               background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.02) 100%)',
               boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.8), inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(255,255,255,0.1)',
               backdropFilter: 'blur(20px) saturate(180%)',
               minHeight: '600px'
             }}>
          
          {/* Top Gradient Border Effect */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          
          {/* Card Content with Fade Animation */}
          <div className={`p-12 lg:p-16 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'} flex items-center justify-center`} style={{ minHeight: '600px' }}>
            {currentProject.type === 'mobile' ? (
              // Mobile Project Layout
              <div className="grid lg:grid-cols-4 gap-8 items-center justify-center w-full max-w-6xl h-full">
                {/* Left Side - Content (1/4 space) */}
                <div className="lg:col-span-1 space-y-4 flex flex-col justify-center h-full">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3">{currentProject.title}</h3>
                    <p className="text-lg text-gray-300">{currentProject.subtitle}</p>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-base">{currentProject.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* GitHub Link */}
                  <div className="pt-4">
                    <a href={currentProject.github} 
                       className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
                      <Github size={20} />
                      <span className="text-sm font-medium">View Source Code</span>
                    </a>
                  </div>
                </div>

                {/* Right Side - Mobile Screenshots Grid (3/4 space) */}
                <div className="lg:col-span-3 flex gap-4 justify-center lg:justify-end items-center h-full">
                  {currentProject.screens?.map((screen, idx) => (
                    <div key={idx} className="relative group flex-1 max-w-none">
                      <div
                        className="h-full w-auto rounded-[24px] overflow-hidden border-2 border-white/10 shadow-xl transition-transform duration-300 hover:scale-105"
                        style={{ aspectRatio: `${screen.width} / ${screen.height}`, minHeight: '400px' }}
                      >
                        <img 
                          src={screen.src}
                          alt={`Screenshot ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : currentProject.type === 'gallery' ? (
              // Gallery Project Layout
              <div className="grid lg:grid-cols-4 gap-8 items-center justify-center w-full max-w-6xl h-full">
                {/* Left Side - Content (1/4 space) */}
                <div className="lg:col-span-1 space-y-4 flex flex-col justify-center h-full">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3">{currentProject.title}</h3>
                    <p className="text-lg text-gray-300">{currentProject.subtitle}</p>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-base">{currentProject.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* GitHub Link */}
                  <div className="pt-4">
                    <a href={currentProject.github} 
                       className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
                      <Github size={20} />
                      <span className="text-sm font-medium">View Source Code</span>
                    </a>
                  </div>
                </div>

                {/* Right Side - Gallery with Navigation (3/4 space) */}
                <div className="lg:col-span-3 flex items-center justify-center h-full overflow-hidden">
                  {/* Gallery Image */}
                  {currentProject.gallery && currentProject.gallery[currentGalleryIndex] && (
                    <div className="flex justify-center items-center h-full w-full px-16">
                      <div
                        className="relative max-h-[450px] max-w-full w-auto h-auto rounded-[24px] overflow-hidden border-2 border-white/10 shadow-xl"
                        style={{ 
                          aspectRatio: `${currentProject.gallery[currentGalleryIndex].width} / ${currentProject.gallery[currentGalleryIndex].height}`
                        }}
                      >
                        <img 
                          src={currentProject.gallery[currentGalleryIndex].src}
                          alt={`Gallery image ${currentGalleryIndex + 1}`}
                          className="w-full h-full object-contain"
                        />
                        
                        {/* Navigation Button - Left */}
                        <button
                          onClick={() => setCurrentGalleryIndex((prev) => (prev - 1 + (currentProject.gallery?.length || 0)) % (currentProject.gallery?.length || 0))}
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 p-1.5 bg-black/30 hover:bg-black/50 border border-white/20 rounded-full text-white transition-all hover:scale-110"
                        >
                          <ChevronLeft size={16} />
                        </button>

                        {/* Navigation Button - Right */}
                        <button
                          onClick={() => setCurrentGalleryIndex((prev) => (prev + 1) % (currentProject.gallery?.length || 0))}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 p-1.5 bg-black/30 hover:bg-black/50 border border-white/20 rounded-full text-white transition-all hover:scale-110"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Gallery Dots Indicator */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {currentProject.gallery?.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentGalleryIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === currentGalleryIndex ? 'bg-white' : 'bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Desktop Project Layout
              <div className="grid lg:grid-cols-4 gap-8 items-center justify-center w-full max-w-6xl h-full">
                {/* Left Side - Content (1/4 space) */}
                <div className="lg:col-span-1 space-y-4 flex flex-col justify-center h-full">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3">{currentProject.title}</h3>
                    <p className="text-lg text-gray-300">{currentProject.subtitle}</p>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-base">{currentProject.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* GitHub Link */}
                  <div className="pt-4">
                    <a href={currentProject.github}
                       className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
                      <Github size={20} />
                      <span className="text-sm font-medium">View Source Code</span>
                    </a>
                  </div>
                </div>

                {/* Right Side - Desktop Image (3/4 space) */}
                <div className="lg:col-span-3 flex justify-center items-center h-full">
                  <div className="w-full max-w-4xl rounded-[24px] overflow-hidden border-2 border-white/10 shadow-xl transition-transform duration-300 hover:scale-105">
                    <img 
                      src={currentProject.image} 
                      alt="Desktop Application" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Slide Indicators - Same distance from card as nav buttons */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 z-30">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex 
                  ? 'w-8 bg-white' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons - Outside the card */}
        <button
          onClick={prevSlide}
          className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg"
          style={{ boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.4)' }}>
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg"
          style={{ boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.4)' }}>
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
