import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code2, Palette, Smartphone, Globe, GitBranch, Bug } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Frontend Development",
      description: "Building modern web interfaces",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "Bootstrap", level: 88 }
      ]
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Responsive Design",
      description: "Mobile-first approach",
      skills: [
        { name: "Mobile-Friendly Layouts", level: 90 },
        { name: "Cross-Browser Compatibility", level: 85 },
        { name: "Performance Optimization", level: 80 },
        { name: "Accessibility", level: 75 }
      ]
    },
    {
      icon: <GitBranch className="h-6 w-6" />,
      title: "Version Control",
      description: "Collaborative development",
      skills: [
        { name: "Git", level: 80 },
        { name: "GitHub", level: 85 },
        { name: "Code Documentation", level: 80 },
        { name: "Project Management", level: 75 }
      ]
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "UI/UX Awareness",
      description: "User-centered design",
      skills: [
        { name: "Clean Design Principles", level: 85 },
        { name: "User-Friendly Navigation", level: 90 },
        { name: "Color Theory", level: 80 },
        { name: "Typography", level: 85 }
      ]
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Web Technologies",
      description: "Modern web standards",
      skills: [
        { name: "SEO Basics", level: 75 },
        { name: "Web Standards", level: 85 },
        { name: "Progressive Web Apps", level: 70 },
        { name: "API Integration", level: 75 }
      ]
    },
    {
      icon: <Bug className="h-6 w-6" />,
      title: "Problem Solving",
      description: "Debugging and optimization",
      skills: [
        { name: "Code Debugging", level: 85 },
        { name: "Performance Optimization", level: 80 },
        { name: "Testing", level: 75 },
        { name: "Code Review", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-accent">Expertise</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            A comprehensive skill set focused on modern front-end development, 
            responsive design, and creating exceptional user experiences.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="project-card border-accent/20 h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-accent font-semibold">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {[
            { label: "Projects Completed", value: "15+" },
            { label: "Technologies Mastered", value: "8+" },
            { label: "Years Learning", value: "3+" },
            { label: "Client Satisfaction", value: "100%" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;