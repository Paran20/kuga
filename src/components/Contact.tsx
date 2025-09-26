import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Linkedin, Github, MapPin, Phone, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "skugaparan2@gmail.com",
    href: "mailto:skugaparan2@gmail.com",
    description: "Primary contact for professional inquiries"
  },
  {
    icon: Mail,
    title: "University Email",
    value: "kugaparans.22@uom.lk",
    href: "mailto:kugaparans.22@uom.lk",
    description: "Academic and research collaborations"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "linkedin.com/in/kugaparan",
    href: "https://linkedin.com/in/kugaparan",
    description: "Professional networking and career updates"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Sri Lanka",
    description: "Available for local and remote opportunities"
  }
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Let's connect and explore opportunities for collaboration, projects, or professional discussions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="fade-in-up">
              <div className="mb-8">
                <h3 className="text-2xl font-display font-semibold text-text-primary mb-4">
                  Contact Information
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  I'm always interested in discussing new opportunities, collaborating on interesting projects, 
                  or simply connecting with fellow engineers and technology enthusiasts. Feel free to reach out!
                </p>
                
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="group">
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : '_self'}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                          className="flex items-start gap-4 p-4 bg-card/30 backdrop-blur-sm rounded-lg hover:bg-card-hover hover:shadow-md transition-all duration-300"
                        >
                          <div className="flex-shrink-0 w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <info.icon className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-300">
                              {info.title}
                            </h4>
                            <p className="text-accent font-medium">{info.value}</p>
                            <p className="text-text-muted text-sm">{info.description}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 p-4 bg-card/30 backdrop-blur-sm rounded-lg">
                          <div className="flex-shrink-0 w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <info.icon className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-text-primary">{info.title}</h4>
                            <p className="text-accent font-medium">{info.value}</p>
                            <p className="text-text-muted text-sm">{info.description}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Statement */}
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-text-primary mb-3">Professional Interests</h4>
                  <ul className="space-y-2 text-text-muted text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      Research collaborations in chemical & process engineering
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      Internship opportunities in process optimization
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      Data analytics and engineering software projects
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      Academic mentoring and tutoring opportunities
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="fade-in-up" style={{ animationDelay: "0.2s" }}>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-2xl font-display font-semibold text-text-primary mb-6">
                    Get In Touch
                  </h3>
                  
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    Ready to discuss opportunities, collaborations, or projects? I'd love to hear from you!
                    Please fill out the form below and I'll get back to you as soon as possible.
                  </p>
                  
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gradient-primary text-primary-foreground hover:shadow-glow hover:scale-105 transition-all duration-300 font-semibold py-4"
                  >
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLScnkT2lJkvXdO1mdOm7CNG2Vbxd-5InJqKku04cgHlxKxi1Mw/viewform?usp=sharing&ouid=103141212385843194603"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 justify-center"
                    >
                      <Send className="h-5 w-5" />
                      Open Contact Form
                    </a>
                  </Button>
                  
                  <div className="mt-6 p-4 bg-surface/50 rounded-lg border border-border/50">
                    <p className="text-sm text-text-muted text-center">
                      This will open a Google Form in a new tab where you can send me a message directly.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Statement */}
          <div className="text-center mt-16 fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Card className="bg-gradient-accent text-accent-foreground">
              <CardContent className="p-8">
                <h3 className="text-xl font-display font-semibold mb-4">
                  Ready to Innovate Together?
                </h3>
                <p className="text-accent-foreground/90 max-w-2xl mx-auto">
                  Whether you're looking for a dedicated engineering student for your project, 
                  seeking collaboration on research, or simply want to discuss the latest trends 
                  in chemical engineering and data analytics, I'd love to hear from you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}