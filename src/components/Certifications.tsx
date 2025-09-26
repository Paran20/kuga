import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Award, Calendar, Building } from "lucide-react";

const certifications = [
  {
    title: "Power BI for Data Analysts",
    issuer: "Microsoft Press",
    platform: "LinkedIn Learning",
    date: "2023",
    category: "Data Analytics",
    description: "Comprehensive course covering data modeling, visualization, and business intelligence using Power BI.",
    skills: ["Power BI", "Data Modeling", "Business Intelligence", "Dashboard Creation"],
    verified: true,
    color: "bg-blue-500"
  },
  {
    title: "MATLAB Essential Training",
    issuer: "LinkedIn Learning",
    platform: "LinkedIn Learning",
    date: "2023",
    category: "Engineering Tools",
    description: "Complete MATLAB programming fundamentals including data analysis, visualization, and algorithm development.",
    skills: ["MATLAB Programming", "Data Analysis", "Visualization", "Algorithm Development"],
    verified: true,
    color: "bg-orange-500"
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online",
    platform: "Coursera",
    date: "2023",
    category: "Machine Learning",
    description: "Foundational machine learning course covering regression, classification, and neural networks.",
    skills: ["Machine Learning", "Regression", "Classification", "Neural Networks"],
    verified: true,
    color: "bg-green-500"
  },
  {
    title: "Fundamentals of Visualization with Tableau",
    issuer: "UC Davis",
    platform: "Coursera",
    date: "2023",
    category: "Data Visualization",
    description: "Data visualization principles and practical implementation using Tableau for business insights.",
    skills: ["Tableau", "Data Visualization", "Business Analytics", "Dashboard Design"],
    verified: true,
    color: "bg-purple-500"
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    platform: "Online Learning",
    date: "2023",
    category: "Programming",
    description: "Python programming fundamentals with focus on engineering applications and data analysis.",
    skills: ["Python Programming", "Data Structures", "Engineering Applications"],
    verified: true,
    verificationCode: "nUFSvDSV5U",
    color: "bg-yellow-500"
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta",
    platform: "Coursera",
    date: "2023",
    category: "Web Development",
    description: "JavaScript programming for web development including modern ES6+ features and DOM manipulation.",
    skills: ["JavaScript", "Web Development", "ES6+", "DOM Manipulation"],
    verified: true,
    color: "bg-indigo-500"
  },
  {
    title: "Six Sigma White Belt",
    issuer: "Quality Management Institute",
    platform: "Professional Certification",
    date: "2023",
    category: "Quality Management",
    description: "Introduction to Six Sigma methodology and quality improvement principles for process optimization.",
    skills: ["Six Sigma", "Quality Management", "Process Improvement", "DMAIC"],
    verified: true,
    color: "bg-gray-500"
  }
];

const categories = [
  { name: "All", count: certifications.length },
  { name: "Data Analytics", count: certifications.filter(c => c.category === "Data Analytics").length },
  { name: "Engineering Tools", count: certifications.filter(c => c.category === "Engineering Tools").length },
  { name: "Machine Learning", count: certifications.filter(c => c.category === "Machine Learning").length },
  { name: "Programming", count: certifications.filter(c => c.category === "Programming").length }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              Professional <span className="gradient-text">Certifications</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Continuous learning through industry-recognized certifications and specialized training
            </p>
          </div>

          {/* Category Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12 fade-in-up" style={{ animationDelay: "0.2s" }}>
            {categories.map((category, index) => (
              <Card key={index} className="bg-card/30 backdrop-blur-sm border-border/50 hover:bg-card-hover transition-all duration-300">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{category.count}</div>
                  <div className="text-sm text-text-muted">{category.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="group bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant hover:bg-card-hover transition-all duration-300 hover-glow h-full">
                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-3 h-3 rounded-full ${cert.color} flex-shrink-0 mt-2`}></div>
                      <div className="flex items-center gap-2">
                        {cert.verified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                            <Award className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Title & Issuer */}
                    <h3 className="text-lg font-display font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h3>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-text-muted text-sm">
                        <Building className="h-4 w-4" />
                        {cert.issuer}
                      </div>
                      <div className="flex items-center gap-2 text-text-muted text-sm">
                        <Calendar className="h-4 w-4" />
                        {cert.date} • {cert.platform}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <Badge variant="outline" className="mb-4 border-primary/20 text-primary">
                      {cert.category}
                    </Badge>

                    {/* Description */}
                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      {cert.description}
                    </p>

                    {/* Skills */}
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-text-primary mb-2 uppercase tracking-wide">
                        Skills Covered
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex} 
                            variant="secondary" 
                            className="text-xs bg-surface hover:bg-primary/10"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Verification Code */}
                    {cert.verificationCode && (
                      <div className="mb-4 p-3 bg-surface/50 rounded-lg">
                        <div className="text-xs font-semibold text-text-primary mb-1">Verification Code</div>
                        <div className="text-xs font-mono text-accent">{cert.verificationCode}</div>
                      </div>
                    )}

                    {/* Action Button */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-primary/20 hover:bg-primary/10 hover:border-primary"
                    >
                      View Certificate
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Certification Summary */}
          <div className="mt-16 fade-in-up" style={{ animationDelay: "1s" }}>
            <Card className="bg-gradient-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-display font-bold mb-4">
                  Commitment to Continuous Learning
                </h3>
                <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                  These certifications represent my dedication to staying current with industry trends and 
                  technologies. I continuously seek opportunities to expand my knowledge and apply new 
                  skills to engineering challenges.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div>
                    <div className="text-3xl font-bold mb-2">7+</div>
                    <div className="text-primary-foreground/80 text-sm">Certifications</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">5</div>
                    <div className="text-primary-foreground/80 text-sm">Skill Categories</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">100%</div>
                    <div className="text-primary-foreground/80 text-sm">Verified</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">2023</div>
                    <div className="text-primary-foreground/80 text-sm">Recent Year</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}