import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowUp, Heart } from "lucide-react";

const socialLinks = [
  {
    name: "Email",
    href: "mailto:skugaparan2@gmail.com",
    icon: Mail,
    description: "Send me an email"
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/kugaparan",
    icon: Linkedin,
    description: "Connect on LinkedIn"
  },
  {
    name: "GitHub",
    href: "https://github.com/kugaparan",
    icon: Github,
    description: "View my code"
  }
];

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" }
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & Description */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold gradient-text mb-2">
                  Kugaparan Suntharalingam
                </h3>
                <p className="text-text-secondary text-sm">
                  Chemical & Process Engineering Student
                </p>
              </div>
              
              <p className="text-text-muted leading-relaxed mb-6 max-w-md">
                Passionate about solving complex engineering challenges through innovative 
                process design, data analytics, and sustainable solutions. Always eager to 
                learn and contribute to meaningful projects.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((link, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    asChild
                    className="border-border/50 hover:bg-primary/10 hover:border-primary/20 hover:scale-110 transition-all duration-300"
                  >
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : '_self'}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                      aria-label={link.description}
                    >
                      <link.icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-text-muted hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Contact</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-text-muted">Email</p>
                  <a
                    href="mailto:skugaparan2@gmail.com"
                    className="text-accent hover:text-accent-dark transition-colors duration-300"
                  >
                    skugaparan2@gmail.com
                  </a>
                </div>
                
                <div>
                  <p className="text-text-muted">University</p>
                  <p className="text-text-secondary">University of Moratuwa</p>
                </div>
                
                <div>
                  <p className="text-text-muted">Location</p>
                  <p className="text-text-secondary">Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <span>© 2024 Kugaparan Suntharalingam. Made with</span>
              <Heart className="h-4 w-4 text-accent fill-current" />
              <span>and engineering precision.</span>
            </div>
            
            <div className="flex items-center gap-4">
              <p className="text-text-muted text-sm">
                Portfolio v2.0 • Built with React & TypeScript
              </p>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                <ArrowUp className="h-4 w-4 mr-1" />
                Back to Top
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}