import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Neural Commerce",
    category: "E-commerce AI",
    description: "Personalized shopping experience powered by machine learning algorithms that increased conversion rates by 340%.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBhaXxlbnwxfHx8fDE3NTY5MTgyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Machine Learning", "E-commerce", "UX Design"]
  },
  {
    title: "MedAI Diagnostics",
    category: "Healthcare Technology",
    description: "AI-powered diagnostic tool that helps medical professionals identify conditions with 97% accuracy.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTY5MTgyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Computer Vision", "Healthcare", "Deep Learning"]
  },
  {
    title: "Smart City Analytics",
    category: "Urban Intelligence",
    description: "Data-driven insights platform that optimizes city infrastructure and reduces energy consumption by 45%.",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHl8ZW58MXx8fHwxNzU2OTE4MjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Data Analytics", "IoT", "Sustainability"]
  }
];

export function Portfolio() {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-20 lg:mb-32">
            <div className="grid lg:grid-cols-2 gap-16 items-end">
              <div>
                <h2 className="text-4xl lg:text-6xl font-light tracking-tight text-primary mb-6">
                  Selected
                  <br />
                  <span className="italic">Work</span>
                </h2>
                <p className="text-xl font-light text-muted-foreground leading-relaxed">
                  Discover how we've helped organizations transform their challenges into intelligent solutions.
                </p>
              </div>
              <div className="text-right">
                <button className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-muted-foreground hover:text-primary transition-colors">
                  View All Projects
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="space-y-24 lg:space-y-32">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                        {project.category}
                      </p>
                      <h3 className="text-3xl lg:text-4xl font-light tracking-tight text-primary group-hover:text-muted-foreground transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-lg font-light text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 text-xs font-medium tracking-wide uppercase bg-muted text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-primary hover:text-muted-foreground transition-colors pt-4">
                      View Case Study
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}