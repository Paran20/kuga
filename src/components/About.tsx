import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Target, Lightbulb, Users } from "lucide-react";
import profilePlaceholder from "@/assets/profile-placeholder.jpg";

const strengths = [
  {
    icon: Brain,
    title: "Analytical Thinking",
    description: "Strong foundation in thermodynamics and process systems with keen analytical skills for complex problem-solving."
  },
  {
    icon: Target,
    title: "Process Optimization",
    description: "Passionate about improving efficiency and performance in chemical and process engineering applications."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Combining traditional engineering principles with modern data analytics to create innovative solutions."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Experienced in teamwork through academic projects and leadership roles in student organizations."
  }
];

const interests = [
  "Process Engineering", "Data Analytics", "Thermodynamics", "Heat Transfer",
  "Machine Learning", "Python Programming", "Film & Technology", "Continuous Learning"
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Driven by curiosity and powered by engineering principles
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Profile Image & Core Info */}
            <div className="lg:col-span-1 fade-in-up">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="relative mb-6">
                      <img
                        src={profilePlaceholder}
                        alt="Kugaparan Suntharalingam"
                        className="w-48 h-48 mx-auto rounded-2xl object-cover shadow-lg"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-10"></div>
                    </div>
                    
                    <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
                      Kugaparan Suntharalingam
                    </h3>
                    <p className="text-text-secondary mb-4">
                      Chemical & Process Engineering Student
                    </p>
                    <p className="text-accent font-medium mb-6">
                      University of Moratuwa
                    </p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">5+</div>
                        <div className="text-sm text-text-muted">Projects</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">7+</div>
                        <div className="text-sm text-text-muted">Certifications</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Professional Summary */}
              <div className="fade-in-up" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-2xl font-display font-semibold text-text-primary mb-4">
                  Professional Summary
                </h3>
                <div className="prose prose-lg max-w-none">
                  <p className="text-text-secondary leading-relaxed mb-4">
                    I am a motivated and detail-oriented undergraduate in Chemical & Process Engineering 
                    at the University of Moratuwa, with strong foundations in thermodynamics, process systems, 
                    and data analysis. My passion lies in applying technical knowledge and analytical skills 
                    to solve complex engineering challenges and optimize industrial processes.
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    Beyond academics, I'm deeply interested in the intersection of traditional engineering 
                    principles and modern data analytics. I enjoy exploring how machine learning and data 
                    visualization can enhance process optimization and decision-making in chemical engineering.
                  </p>
                </div>
              </div>

              {/* Key Strengths */}
              <div className="fade-in-up" style={{ animationDelay: "0.4s" }}>
                <h3 className="text-2xl font-display font-semibold text-text-primary mb-6">
                  Key Strengths
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {strengths.map((strength, index) => (
                    <Card key={index} className="bg-card/30 backdrop-blur-sm border-border/50 hover:bg-card-hover hover:shadow-md transition-all duration-300">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <strength.icon className="h-6 w-6 text-accent mt-1" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-text-primary mb-1">
                              {strength.title}
                            </h4>
                            <p className="text-text-muted text-sm leading-relaxed">
                              {strength.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="fade-in-up" style={{ animationDelay: "0.6s" }}>
                <h3 className="text-2xl font-display font-semibold text-text-primary mb-4">
                  Areas of Interest
                </h3>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-surface hover:bg-primary/10 hover:text-primary transition-colors duration-300 cursor-default"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}