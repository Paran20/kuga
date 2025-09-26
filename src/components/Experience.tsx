import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Award, Video, BookOpen, ChevronRight } from "lucide-react";

const experiences = [
  {
    role: "Video Editor",
    company: "Fiverr (Freelancer)",
    period: "2022 – 2023",
    location: "Remote",
    type: "Freelance",
    icon: Video,
    description: "Provided professional video editing services to international clients, specializing in short advertisements and YouTube content creation.",
    responsibilities: [
      "Designed and edited engaging short advertisements using Canva",
      "Created YouTube content with professional editing techniques",
      "Developed visually appealing templates and graphics tailored to client needs",
      "Managed client requirements and consistently delivered projects on time",
      "Built strong client relationships resulting in repeat business"
    ],
    achievements: [
      "Maintained 5-star rating across all projects",
      "Completed 50+ successful video editing projects",
      "Developed expertise in motion graphics and visual storytelling"
    ],
    skills: ["Canva", "Video Editing", "Client Management", "Creative Design", "Time Management"]
  },
  {
    role: "Volunteer Tutor",
    company: "J/Chavakachcheri Hindu College",
    period: "Oct 2023 – Nov 2023",
    location: "Sri Lanka",
    type: "Volunteer",
    icon: BookOpen,
    description: "Conducted tutoring sessions for Advanced Level students in Combined Mathematics and Chemistry, helping them prepare for national examinations.",
    responsibilities: [
      "Conducted individual and group tutoring sessions",
      "Developed customized learning materials for different student needs",
      "Provided exam preparation strategies and techniques",
      "Mentored students on academic and career guidance",
      "Collaborated with school faculty to align teaching methods"
    ],
    achievements: [
      "Helped 20+ students improve their academic performance",
      "Developed innovative teaching methods for complex concepts",
      "Received positive feedback from students and faculty"
    ],
    skills: ["Teaching", "Mathematics", "Chemistry", "Mentoring", "Communication"]
  }
];

const leadership = [
  {
    role: "Prefect",
    organization: "J/Chavakachcheri Hindu College",
    period: "2020-2021",
    description: "Led student body initiatives and maintained discipline standards",
    icon: Award
  },
  {
    role: "Member",
    organization: "Tamil Literary Association, University of Moratuwa",
    period: "2023 – Present",
    description: "Organized model exams for Physical and Biological Science students",
    icon: Users
  },
  {
    role: "Member",
    organization: "Chess Club",
    period: "2019-2021",
    description: "Participated in inter-school competitions and strategic thinking development",
    icon: Users
  }
];

const softSkills = [
  "Problem Solving & Analytical Thinking",
  "Communication & Teamwork",
  "Time Management & Adaptability", 
  "Quick Learning with Growth Mindset",
  "Leadership & Mentoring",
  "Client Management",
  "Creative Thinking",
  "Project Management"
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Building expertise through diverse professional and leadership experiences
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-12 mb-16">
            {experiences.map((exp, index) => (
              <div key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-elegant hover:bg-card-hover transition-all duration-300 hover-glow">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Left Column - Role & Company Info */}
                      <div className="lg:w-1/3">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                            <exp.icon className="h-6 w-6 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="text-xl font-display font-semibold text-text-primary mb-1">
                              {exp.role}
                            </h3>
                            <p className="text-accent font-medium mb-2">{exp.company}</p>
                            <div className="space-y-1 text-sm text-text-muted">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {exp.period}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                {exp.location}
                              </div>
                            </div>
                            <Badge 
                              variant="secondary"
                              className="mt-2 bg-surface hover:bg-primary/10"
                            >
                              {exp.type}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Details */}
                      <div className="lg:w-2/3">
                        <p className="text-text-secondary leading-relaxed mb-6">
                          {exp.description}
                        </p>

                        {/* Responsibilities */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-text-primary mb-3 text-sm uppercase tracking-wide">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((resp, respIndex) => (
                              <li key={respIndex} className="flex items-start gap-2 text-text-muted text-sm">
                                <ChevronRight className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Achievements */}
                        <div className="mb-6">
                          <h4 className="font-semibold text-text-primary mb-3 text-sm uppercase tracking-wide">
                            Key Achievements
                          </h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, achIndex) => (
                              <li key={achIndex} className="flex items-start gap-2 text-text-muted text-sm">
                                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Skills */}
                        <div>
                          <h4 className="font-semibold text-text-primary mb-3 text-sm uppercase tracking-wide">
                            Skills Developed
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill, skillIndex) => (
                              <Badge 
                                key={skillIndex} 
                                variant="secondary" 
                                className="bg-surface hover:bg-primary/10 text-xs"
                              >
                                {skill}
                              </Badge>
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

          {/* Leadership & Memberships */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="fade-in-up" style={{ animationDelay: "0.6s" }}>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold text-text-primary mb-6">
                    Leadership & <span className="gradient-text">Memberships</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {leadership.map((item, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-surface/30 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
                          <item.icon className="h-4 w-4 text-accent-foreground" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary text-sm">{item.role}</h4>
                          <p className="text-accent text-sm mb-1">{item.organization}</p>
                          <p className="text-text-muted text-xs mb-2">{item.period}</p>
                          <p className="text-text-muted text-xs">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Soft Skills */}
            <div className="fade-in-up" style={{ animationDelay: "0.8s" }}>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold text-text-primary mb-6">
                    Core <span className="gradient-text">Competencies</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {softSkills.map((skill, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-surface/30 rounded-lg hover:bg-surface/50 transition-colors duration-300">
                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                        <span className="text-text-secondary text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Experience Summary */}
          <div className="text-center fade-in-up" style={{ animationDelay: "1s" }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2+</div>
                <div className="text-text-muted text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-text-muted text-sm">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <div className="text-text-muted text-sm">Students Tutored</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5★</div>
                <div className="text-text-muted text-sm">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}