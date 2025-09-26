import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Code, Database, BarChart3, Settings, Brain, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Engineering Tools",
    icon: Settings,
    color: "text-blue-600",
    skills: [
      { name: "MATLAB", level: 85, description: "Advanced programming and simulation" },
      { name: "Aspen Plus", level: 70, description: "Process simulation and design" },
      { name: "Python", level: 90, description: "NumPy, Pandas, Matplotlib" },
      { name: "Excel", level: 95, description: "Advanced functions and VBA" }
    ]
  },
  {
    title: "Programming & Development",
    icon: Code,
    color: "text-green-600",
    skills: [
      { name: "Python", level: 90, description: "Data analysis and automation" },
      { name: "JavaScript", level: 75, description: "Web development and interactivity" },
      { name: "SQL", level: 70, description: "Database queries and management" },
      { name: "GitHub", level: 80, description: "Version control and collaboration" }
    ]
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    color: "text-purple-600",
    skills: [
      { name: "Power BI", level: 85, description: "Business intelligence and dashboards" },
      { name: "Tableau", level: 80, description: "Data visualization and reporting" },
      { name: "Machine Learning", level: 75, description: "Regression, classification, neural networks" },
      { name: "R Programming", level: 70, description: "Statistical analysis and modeling" }
    ]
  },
  {
    title: "Process Knowledge",
    icon: Brain,
    color: "text-orange-600",
    skills: [
      { name: "Thermodynamics", level: 90, description: "Energy systems and cycles" },
      { name: "Heat & Mass Transfer", level: 85, description: "Transport phenomena" },
      { name: "Fluid Mechanics", level: 80, description: "Flow analysis and design" },
      { name: "Separation Processes", level: 85, description: "Distillation and extraction" }
    ]
  },
  {
    title: "Cloud & Databases",
    icon: Database,
    color: "text-indigo-600",
    skills: [
      { name: "Cloud Computing", level: 60, description: "IBM Cloud, AWS basics" },
      { name: "Database Design", level: 65, description: "Relational databases" },
      { name: "Data Modeling", level: 70, description: "ETL processes" },
      { name: "API Integration", level: 65, description: "REST APIs and web services" }
    ]
  },
  {
    title: "Soft Skills",
    icon: Users,
    color: "text-pink-600",
    skills: [
      { name: "Problem Solving", level: 95, description: "Analytical thinking and creativity" },
      { name: "Communication", level: 85, description: "Technical writing and presentations" },
      { name: "Teamwork", level: 90, description: "Collaboration and leadership" },
      { name: "Time Management", level: 85, description: "Project planning and execution" }
    ]
  }
];

const certifications = [
  "Power BI for Data Analysts - Microsoft",
  "MATLAB Essential Training - LinkedIn Learning",
  "Machine Learning - Stanford/Coursera",
  "Tableau Fundamentals - UC Davis",
  "Six Sigma White Belt",
  "Programming with JavaScript - Meta",
  "Python for Beginners - University of Moratuwa"
];

export function Skills() {
  const [visibleSkills, setVisibleSkills] = useState<Set<string>>(new Set());
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillName = entry.target.getAttribute('data-skill');
            if (skillName) {
              setTimeout(() => {
                setVisibleSkills(prev => new Set([...prev, skillName]));
              }, Math.random() * 1000);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillElements = skillsRef.current?.querySelectorAll('[data-skill]');
    skillElements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Comprehensive expertise spanning engineering, programming, and data analytics
            </p>
          </div>

          <div ref={skillsRef}>
            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {skillCategories.map((category, categoryIndex) => (
                <div key={category.title} className="fade-in-up" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                  <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant hover:bg-card-hover transition-all duration-300 h-full">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-lg">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center`}>
                          <category.icon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span className="text-text-primary">{category.title}</span>
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skill.name} data-skill={`${category.title}-${skill.name}`}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-text-primary">
                              {skill.name}
                            </span>
                            <span className="text-xs text-text-muted">
                              {skill.level}%
                            </span>
                          </div>
                          
                          <Progress 
                            value={visibleSkills.has(`${category.title}-${skill.name}`) ? skill.level : 0}
                            className="h-2 mb-1"
                          />
                          
                          <p className="text-xs text-text-muted">
                            {skill.description}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Certifications Section */}
            <div className="fade-in-up" style={{ animationDelay: "0.8s" }}>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl font-display text-text-primary text-center">
                    Professional <span className="gradient-text">Certifications</span>
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {certifications.map((cert, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-3 p-4 bg-surface/50 rounded-lg hover:bg-surface transition-colors duration-300"
                      >
                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                        <span className="text-sm text-text-secondary">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skills Summary */}
            <div className="mt-12 text-center fade-in-up" style={{ animationDelay: "1s" }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">20+</div>
                  <div className="text-text-muted text-sm">Technical Skills</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">7+</div>
                  <div className="text-text-muted text-sm">Certifications</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">5+</div>
                  <div className="text-text-muted text-sm">Programming Languages</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">3+</div>
                  <div className="text-text-muted text-sm">Years Learning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}