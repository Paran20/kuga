import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, Github, ArrowRight, Settings, BarChart3, Zap, Factory, Database } from "lucide-react";

import heatExchangerImg from "@/assets/project-heat-exchanger.jpg";
import columnDesignImg from "@/assets/project-column-design.jpg";
import rankineCycleImg from "@/assets/project-rankine-cycle.jpg";
import acetoneProductionImg from "@/assets/project-acetone-production.jpg";
import storageTankImg from "@/assets/project-storage-tank.jpg";

const projects = [
  {
    id: 1,
    title: "Heat Exchanger Design",
    subtitle: "Shell-and-Tube Exchanger for Industrial Cooling",
    description: "Designed a comprehensive shell-and-tube heat exchanger for vacuum residue cooling using water, incorporating thermal design calculations and optimization.",
    image: heatExchangerImg,
    icon: Settings,
    tags: ["Thermal Design", "Heat Transfer", "Process Equipment", "MATLAB"],
    status: "Completed",
    details: {
      objective: "Design an efficient shell-and-tube heat exchanger for cooling vacuum residue in an industrial refinery process",
      scope: "Complete thermal and mechanical design including heat duty calculations, surface area optimization, and pressure drop analysis",
      technologies: ["MATLAB", "Aspen Plus", "Excel"],
      outcomes: [
        "Achieved 95% heat transfer efficiency",
        "Optimized design for minimal pressure drop",
        "Cost-effective solution meeting industry standards",
        "Comprehensive design documentation"
      ],
      challenges: "Balancing heat transfer efficiency with pressure drop constraints while maintaining economic viability",
      duration: "3 months"
    }
  },
  {
    id: 2,
    title: "Packed Column Design",
    subtitle: "Benzene-Toluene Separation System",
    description: "Developed a packed column for benzene-toluene separation with detailed calculations for column diameter, packing height, and flow distribution.",
    image: columnDesignImg,
    icon: BarChart3,
    tags: ["Separation Processes", "Mass Transfer", "Column Design", "Process Optimization"],
    status: "Completed",
    details: {
      objective: "Design an efficient packed column for benzene-toluene separation in a petrochemical process",
      scope: "Complete design including column sizing, packing selection, hydraulic calculations, and process optimization",
      technologies: ["MATLAB", "Aspen Plus", "McCabe-Thiele Method"],
      outcomes: [
        "99.5% separation efficiency achieved",
        "Optimized packing selection for maximum efficiency",
        "Minimized energy consumption",
        "Detailed hydraulic analysis completed"
      ],
      challenges: "Optimizing column height vs diameter trade-off while ensuring proper liquid distribution",
      duration: "2 months"
    }
  },
  {
    id: 3,
    title: "Regenerative Rankine Cycle Power Plotter",
    subtitle: "Python-Based Efficiency Simulator",
    description: "Developed a Python-based cycle simulator for efficiency analysis with a working website (kugaparan.xyz) to plot efficiency graphs and share technical notes.",
    image: rankineCycleImg,
    icon: Zap,
    tags: ["Python", "Thermodynamics", "Data Visualization", "Web Development"],
    status: "Live",
    website: "https://kugaparan.xyz",
    github: "https://github.com/kugaparan",
    details: {
      objective: "Create an interactive tool for analyzing regenerative Rankine cycle performance and efficiency optimization",
      scope: "Full-stack development including thermodynamic calculations, data visualization, and web interface",
      technologies: ["Python", "NumPy", "Matplotlib", "Flask", "JavaScript", "HTML/CSS"],
      outcomes: [
        "Interactive efficiency plotting tool",
        "Real-time performance analysis",
        "Educational resource for students",
        "Open-source contribution to engineering community"
      ],
      challenges: "Implementing complex thermodynamic calculations while maintaining user-friendly interface",
      duration: "4 months"
    }
  },
  {
    id: 4,
    title: "Acetone Production Process Design",
    subtitle: "Comprehensive Feasibility and Design Study",
    description: "Conducted a complete design study covering feasibility analysis, techno-economics, process flow diagrams, and material/energy balances.",
    image: acetoneProductionImg,
    icon: Factory,
    tags: ["Process Design", "Feasibility Study", "Economic Analysis", "Material Balance"],
    status: "Completed",
    details: {
      objective: "Develop a comprehensive acetone production process from concept to detailed design",
      scope: "Complete process development including market analysis, process design, material and energy balances, and economic evaluation",
      technologies: ["Aspen Plus", "Excel", "Process Simulation", "Economic Modeling"],
      outcomes: [
        "Viable process design with 15% IRR",
        "Optimized material and energy balances",
        "Comprehensive safety and environmental assessment",
        "Detailed economic feasibility report"
      ],
      challenges: "Integrating multiple process units while optimizing for both technical performance and economic viability",
      duration: "6 months"
    }
  },
  {
    id: 5,
    title: "Process Equipment Design",
    subtitle: "Molasses Storage Tank Design",
    description: "Team project focusing on designing a molasses storage tank, applying mechanical and process design principles for optimal storage solutions.",
    image: storageTankImg,
    icon: Database,
    tags: ["Mechanical Design", "Storage Systems", "Team Project", "Process Safety"],
    status: "Ongoing",
    details: {
      objective: "Design a safe and efficient molasses storage tank system for an industrial sugar processing facility",
      scope: "Complete mechanical and process design including structural analysis, heating systems, and safety features",
      technologies: ["AutoCAD", "MATLAB", "Process Safety Analysis", "Structural Design"],
      outcomes: [
        "Design in progress - 75% complete",
        "Optimized heating system design",
        "Comprehensive safety analysis",
        "Cost-effective storage solution"
      ],
      challenges: "Managing viscous fluid storage while maintaining temperature control and ensuring safety compliance",
      duration: "4 months (ongoing)"
    }
  }
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Engineering solutions that combine theoretical knowledge with practical applications
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={project.id} className="fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="group bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant hover:bg-card-hover transition-all duration-300 hover-glow h-full">
                  <CardContent className="p-0">
                    {/* Project Image */}
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                      
                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        <Badge
                          variant={project.status === "Live" ? "default" : project.status === "Ongoing" ? "secondary" : "outline"}
                          className={
                            project.status === "Live" 
                              ? "bg-gradient-accent text-accent-foreground"
                              : project.status === "Ongoing"
                              ? "bg-primary/10 text-primary border-primary/20"
                              : "bg-surface/90 text-text-secondary"
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>

                      {/* Icon */}
                      <div className="absolute top-4 left-4 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <project.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-display font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm font-medium text-accent mb-3">
                        {project.subtitle}
                      </p>
                      
                      <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.slice(0, 2).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="secondary" className="text-xs bg-surface hover:bg-primary/10">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 2 && (
                          <Badge variant="secondary" className="text-xs bg-surface">
                            +{project.tags.length - 2} more
                          </Badge>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1 border-primary/20 hover:bg-primary/10 hover:border-primary"
                              onClick={() => setSelectedProject(project)}
                            >
                              View Details
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                          </DialogTrigger>
                          
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border/50">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-display text-text-primary">
                                {selectedProject?.title}
                              </DialogTitle>
                            </DialogHeader>
                            
                            {selectedProject && (
                              <div className="space-y-6">
                                <img
                                  src={selectedProject.image}
                                  alt={selectedProject.title}
                                  className="w-full h-64 object-cover rounded-lg"
                                />
                                
                                <div>
                                  <h4 className="font-semibold text-text-primary mb-2">Objective</h4>
                                  <p className="text-text-secondary text-sm">{selectedProject.details.objective}</p>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold text-text-primary mb-2">Scope</h4>
                                  <p className="text-text-secondary text-sm">{selectedProject.details.scope}</p>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold text-text-primary mb-2">Technologies Used</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {selectedProject.details.technologies.map((tech, index) => (
                                      <Badge key={index} variant="secondary" className="bg-surface">
                                        {tech}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold text-text-primary mb-2">Key Outcomes</h4>
                                  <ul className="space-y-1">
                                    {selectedProject.details.outcomes.map((outcome, index) => (
                                      <li key={index} className="flex items-start gap-2 text-text-secondary text-sm">
                                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                                        {outcome}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold text-text-primary mb-2">Challenges</h4>
                                  <p className="text-text-secondary text-sm">{selectedProject.details.challenges}</p>
                                </div>
                                
                                <div className="flex justify-between items-center pt-4 border-t border-border/50">
                                  <div>
                                    <span className="text-sm text-text-muted">Duration: </span>
                                    <span className="text-sm text-text-primary font-medium">{selectedProject.details.duration}</span>
                                  </div>
                                  
                                  <div className="flex gap-2">
                                    {selectedProject.website && (
                                      <Button size="sm" asChild className="bg-gradient-accent text-accent-foreground">
                                        <a href={selectedProject.website} target="_blank" rel="noopener noreferrer">
                                          <ExternalLink className="mr-1 h-3 w-3" />
                                          Live Demo
                                        </a>
                                      </Button>
                                    )}
                                    {selectedProject.github && (
                                      <Button variant="outline" size="sm" asChild>
                                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                                          <Github className="mr-1 h-3 w-3" />
                                          Code
                                        </a>
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        {/* External Links */}
                        {(project.website || project.github) && (
                          <div className="flex gap-1">
                            {project.website && (
                              <Button variant="ghost" size="sm" asChild className="p-2">
                                <a href={project.website} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </Button>
                            )}
                            {project.github && (
                              <Button variant="ghost" size="sm" asChild className="p-2">
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-3 w-3" />
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}