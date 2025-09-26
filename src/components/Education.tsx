import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award, MapPin } from "lucide-react";

const educationData = [
  {
    institution: "University of Moratuwa",
    degree: "B.Eng. in Chemical & Process Engineering",
    period: "Mar 2023 – Apr 2027",
    location: "Sri Lanka",
    status: "Ongoing",
    description: "Comprehensive engineering program focusing on chemical processes, thermodynamics, heat and mass transfer, and process optimization.",
    highlights: [
      "Process Design Projects",
      "Data Analytics Integration",
      "Industrial Applications",
      "Research Methodologies"
    ]
  },
  {
    institution: "J/Chavakachcheri Hindu College",
    degree: "G.C.E. Advanced Level (Physical Sciences)",
    period: "2021",
    location: "Sri Lanka",
    status: "Completed",
    achievement: "Z-score: 2.1550",
    description: "Specialized in Physical Sciences with strong performance in Mathematics, Physics, and Chemistry.",
    highlights: [
      "Mathematics Excellence",
      "Physics Proficiency",
      "Chemistry Mastery",
      "Academic Leadership"
    ]
  },
  {
    institution: "J/Chavakachcheri Hindu College",
    degree: "G.C.E. Ordinary Level",
    period: "2018",
    location: "Sri Lanka",
    status: "Completed",
    achievement: "8 A's, B in English Literature",
    description: "Outstanding academic performance across multiple subjects with particular strength in STEM fields.",
    highlights: [
      "8 A Grades",
      "STEM Excellence",
      "Well-rounded Performance",
      "Strong Foundation"
    ]
  }
];

export function Education() {
  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              <span className="gradient-text">Education</span> Journey
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Academic foundation built on excellence and continuous learning
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <div key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant hover:bg-card-hover transition-all duration-300 hover-glow">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Left Column - Institution & Achievement */}
                      <div className="lg:w-1/3">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                            <GraduationCap className="h-6 w-6 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="text-xl font-display font-semibold text-text-primary mb-1">
                              {edu.institution}
                            </h3>
                            <div className="flex items-center gap-2 text-text-muted text-sm">
                              <MapPin className="h-4 w-4" />
                              {edu.location}
                            </div>
                          </div>
                        </div>

                        {/* Status & Achievement */}
                        <div className="space-y-2 mb-4">
                          <Badge 
                            variant={edu.status === "Ongoing" ? "default" : "secondary"}
                            className={edu.status === "Ongoing" ? "bg-gradient-accent text-accent-foreground" : ""}
                          >
                            {edu.status}
                          </Badge>
                          
                          {edu.achievement && (
                            <div className="flex items-center gap-2 text-accent font-semibold">
                              <Award className="h-4 w-4" />
                              {edu.achievement}
                            </div>
                          )}
                        </div>

                        {/* Period */}
                        <div className="flex items-center gap-2 text-text-muted">
                          <Calendar className="h-4 w-4" />
                          {edu.period}
                        </div>
                      </div>

                      {/* Right Column - Details */}
                      <div className="lg:w-2/3">
                        <h4 className="text-lg font-semibold text-text-primary mb-3">
                          {edu.degree}
                        </h4>
                        
                        <p className="text-text-secondary leading-relaxed mb-4">
                          {edu.description}
                        </p>

                        {/* Highlights */}
                        <div>
                          <h5 className="text-sm font-semibold text-text-primary mb-2 uppercase tracking-wide">
                            Key Highlights
                          </h5>
                          <div className="grid grid-cols-2 gap-2">
                            {edu.highlights.map((highlight, highlightIndex) => (
                              <div 
                                key={highlightIndex}
                                className="flex items-center gap-2 text-text-muted text-sm"
                              >
                                <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                                {highlight}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Academic Timeline Visual */}
          <div className="mt-16 fade-in-up" style={{ animationDelay: "0.8s" }}>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-primary opacity-30"></div>
              
              <div className="flex justify-center items-center space-x-8">
                <div className="text-center">
                  <div className="w-4 h-4 bg-accent rounded-full mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-text-primary">2018</div>
                  <div className="text-xs text-text-muted">O/L</div>
                </div>
                
                <div className="text-center">
                  <div className="w-4 h-4 bg-accent rounded-full mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-text-primary">2021</div>
                  <div className="text-xs text-text-muted">A/L</div>
                </div>
                
                <div className="text-center">
                  <div className="w-4 h-4 bg-primary rounded-full mx-auto mb-2 animate-pulse-slow"></div>
                  <div className="text-sm font-medium text-text-primary">2023-2027</div>
                  <div className="text-xs text-text-muted">Engineering</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}