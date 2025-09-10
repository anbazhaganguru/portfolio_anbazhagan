import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Calendar, Users, Award } from "lucide-react";

const PortfolioSection = () => {
  const projects = [
    {
      title: "Sports Event Management Web App",
      description: "A comprehensive web-based application for managing sports tournaments, player registration, and scheduling. Built as a college project with a focus on user experience and functionality.",
      image: "bg-gradient-to-br from-blue-600 to-purple-600",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: [
        "Tournament Management System",
        "Player Registration Portal",
        "Event Scheduling",
        "Real-time Updates"
      ],
      category: "Web Application",
      status: "Completed",
      icon: <Award className="h-5 w-5" />
    },
    {
      title: "Small Business Landing Page",
      description: "Modern, mobile-friendly landing page designed for a local business with smooth navigation and engaging UI elements to improve conversion rates and user engagement.",
      image: "bg-gradient-to-br from-green-600 to-emerald-600",
      technologies: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
      features: [
        "Mobile-First Design",
        "Smooth Animations",
        "Contact Forms",
        "SEO Optimized"
      ],
      category: "Landing Page",
      status: "Live",
      icon: <ExternalLink className="h-5 w-5" />
    },
    {
      title: "Personal Portfolio Website",
      description: "Fully responsive portfolio website built with modern web technologies, showcasing projects and skills with clean design and smooth user experience.",
      image: "bg-gradient-to-br from-orange-600 to-red-600",
      technologies: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
      features: [
        "Responsive Layout",
        "Project Showcase",
        "Contact Integration",
        "Performance Optimized"
      ],
      category: "Portfolio",
      status: "Live",
      icon: <Users className="h-5 w-5" />
    }
  ];

  const stats = [
    { label: "Projects Completed", value: "15+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Technologies Used", value: "8+" },
    { label: "Years of Experience", value: "3+" }
  ];

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            A showcase of my recent work, demonstrating expertise in front-end development, 
            responsive design, and creating engaging user experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8 sm:space-y-12 mb-12 sm:mb-16">
          {projects.map((project, index) => (
            <Card key={index} className="project-card border-accent/20 overflow-hidden">
              <CardContent className="p-0">
                <div className={`grid sm:grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Project Image/Visual */}
                  <div className={`${project.image} p-6 sm:p-8 lg:p-12 flex items-center justify-center ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="text-center text-white">
                      <div className="p-4 bg-white/10 rounded-full inline-flex mb-4 backdrop-blur-sm">
                        {project.icon}
                      </div>
                      <h4 className="text-xl font-bold mb-2">{project.category}</h4>
                      <p className="text-white/80">{project.status}</p>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-accent bg-accent/10">
                          {project.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {project.status}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold mb-3 text-accent">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="border-accent/30">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="font-semibold mb-3 text-accent">Key Features</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 items-center">
                      <Button size="sm" className="bg-accent hover:bg-accent/90 w-full sm:w-auto" asChild>
                        <a href="#contact" className="flex items-center justify-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          View Details
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground w-full sm:w-auto">
                        <Github className="h-4 w-4 mr-2" />
                        Source Code
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mb-8 sm:mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your <span className="text-accent">Project?</span>
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with clean code, 
            modern design, and exceptional user experiences.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 font-semibold px-8 w-full sm:w-auto max-w-xs" asChild>
            <a href="#contact" className="flex items-center justify-center">
              Get In Touch
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;