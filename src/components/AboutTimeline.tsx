import { Calendar, Code, FileText, User, Clock, Rocket } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  {
    id: 1,
    title: "PLAN",
    date: "Aug 2024",
    content: "Defined MVP scope and key features using Trello/Figma Selected core technologies to build specialized Python skills (AI, Data, Automation).",
    category: "Planning",
    icon: Calendar,
    relatedIds: [2, 3],
    status: "completed" as const,
    energy: 95,
    metric_label: "Feature Definition Clarity",
    metric_value: "95%",
  },
  {
    id: 2,
    title: "DESIGN",
    date: "Sep 2024",
    content: "Developed wireframes and mockups for intuitive front-end logic. Focused on UX principles to clearly present complex AI/Data outputs.",
    category: "Design",
    icon: FileText,
    relatedIds: [3, 5],
    status: "completed" as const,
    energy: 100,
    metric_label: "UI/UX Prototype Completion",
    metric_value: "100%",
  },
  {
    id: 3,
    title: "INTELLIGENCE",
    date: "Oct 2024",
    content: "Engineered a complex Python-based voice assistant backend Used NLP/ML libraries for high-accuracy intent recognition and dynamic command execution.",
    category: "Development",
    icon: Code,
    relatedIds: [4, 5],
    status: "completed" as const,
    energy: 90,
    metric_label: "Latency Optimization",
    metric_value: "90%",
  },
  {
    id: 4,
    title: "DATA",
    date: "Nov 2024",
    content: "Developed custom financial scripts for market analysis. Implemented a proprietary trading indicator using Pandas and NumPy for back-testing.",
    category: "Analysis",
    icon: User,
    relatedIds: [5],
    status: "in-progress" as const,
    energy: 82,
    metric_label: "Model Accuracy (F-Score)",
    metric_value: "82%",
  },
  {
    id: 5,
    title: "AUTOMATE",
    date: "Dec 2024",
    content: "Created highly efficient, resilient Python automation scripts for repetitive tasks (e.g., scraping, report generation). Focused on scheduling via Celery/Cron.",
    category: "Automation",
    icon: Clock,
    relatedIds: [1, 3],
    status: "pending" as const,
    energy: 95,
    metric_label: "Task Efficiency Gain",
    metric_value: "95%",
  },
];

export default function AboutTimeline() {
  return (
    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 h-full items-center">
      {/* Left Side - Text Content */}
      <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Modern Hero Headline - Compact Version */}
        <div className="space-y-2 mb-6">
          {/* Line 1: Your Vision. [Mockup] My Design. */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[clamp(24px,3.5vw,32px)] font-bold tracking-tight text-white"
                  style={{ fontFamily: "'Space Grotesk', Inter, system-ui" }}>
              Your Vision.
            </span>
            
            {/* Simple Image Card */}
            <div className="w-[70px] h-[40px] rounded-[12px] border-2 border-white overflow-hidden">
              <img src="/assets/about_heading.png" alt="About Heading" className="w-full h-full object-cover" />
            </div>
            
            <span className="text-[clamp(24px,3.5vw,32px)] font-bold tracking-tight text-neutral-500"
                  style={{ fontFamily: "'Space Grotesk', Inter, system-ui" }}>
              My Design.
            </span>
          </div>
          
          {/* Line 2: for [Rocket] Unlimited Potential. */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[clamp(24px,3.5vw,32px)] font-bold tracking-tight text-neutral-500"
                  style={{ fontFamily: "'Space Grotesk', Inter, system-ui" }}>
              for
            </span>
            
            {/* Rocket Pill with Border and Glow - Smaller size with thick border restored */}
            <div className="inline-flex items-center justify-center bg-black/90 backdrop-blur rounded-[12px] px-2 py-1 shadow-lg border-2 border-gray-600"
                 style={{ width: '70px', height: '40px', boxShadow: '0 0 30px rgba(255, 153, 0, 0.3), 0 15px 30px rgba(0,0,0,0.4)' }}>
              <Rocket size={18} className="text-orange-400" 
                      style={{ filter: 'drop-shadow(0 0 10px rgba(255, 153, 0, 0.9))' }} />
            </div>
            
            <span className="text-[clamp(24px,3.5vw,32px)] font-bold tracking-tight text-white"
                  style={{ fontFamily: "'Space Grotesk', Inter, system-ui" }}>
              Unlimited Potential.
            </span>
          </div>
        </div>
        
        <p className="text-neutral-400 leading-relaxed text-base max-w-prose">
          I deliver high-value digital solutions, managing the entire stack. I architect scalable back-ends for NLP-driven intelligence and automation, and complete the robust, performant front-end experience.
        </p>
      </div>

      {/* Right Side - Orbital Timeline */}
      <div className="relative h-full min-h-[560px]">
        <RadialOrbitalTimeline timelineData={timelineData} />
      </div>
    </div>
  );
}
