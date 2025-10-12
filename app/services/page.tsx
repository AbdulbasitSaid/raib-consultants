import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  BookOpen,
  Users,
  TrendingUp,
  Award,
  Briefcase,
  GraduationCap,
  BarChart3,
  Shield,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Training & Services - Comprehensive Organizational Development Solutions",
  description:
    "Explore RAIB Consultants' comprehensive training programs: capacity building, organizational development, technical assistance, leadership development, and more. 70+ courses across 6 categories.",
  keywords: [
    "training programs Nigeria",
    "capacity building",
    "organizational development",
    "leadership training",
    "project management courses",
    "governance training",
    "HR training programs",
  ],
  openGraph: {
    title: "RAIB Training & Services - Transform Your Organization",
    description:
      "Comprehensive training solutions including capacity building, organizational development, and technical assistance. 70+ courses across governance, finance, HR, and more.",
  },
};

export default function ServicesPage() {
  const services = [
    {
      icon: BookOpen,
      title: "Training Methodologies",
      description:
        "Our training programs are built on proven adult learning principles, featuring hands-on exercises, intact group learning, and applied learning approaches that ensure immediate workplace application.",
      features: [
        "Interactive workshops and seminars",
        "Intact team training for cohesive learning",
        "Applied learning with real-world scenarios",
        "Post-training support and follow-up",
      ],
    },
    {
      icon: Users,
      title: "Capacity Building Programs",
      description:
        "Comprehensive programs designed to strengthen organisational capabilities, enhance team performance, and build sustainable systems for long-term success.",
      features: [
        "Leadership development programs",
        "Team building and collaboration",
        "Skills assessment and gap analysis",
        "Customised learning pathways",
      ],
    },
    {
      icon: TrendingUp,
      title: "Organizational Development",
      description:
        "Strategic interventions that transform organisational culture, improve processes, and drive performance excellence across all levels of your organisation.",
      features: [
        "Change management support",
        "Performance management systems",
        "Organisational culture transformation",
        "Strategic planning facilitation",
      ],
    },
    {
      icon: Award,
      title: "Technical Assistance & Advisory",
      description:
        "Expert guidance and hands-on support for complex organisational challenges, providing the technical expertise you need to achieve your goals.",
      features: [
        "Project management support",
        "Policy development and review",
        "Systems design and implementation",
        "Quality assurance and monitoring",
      ],
    },
  ];

  const courseCategories = [
    { icon: Briefcase, title: "Governance & Leadership", count: "15+ courses" },
    {
      icon: BarChart3,
      title: "Finance & Administration",
      count: "12+ courses",
    },
    {
      icon: GraduationCap,
      title: "Public Administration",
      count: "10+ courses",
    },
    {
      icon: Shield,
      title: "Compliance & Risk Management",
      count: "8+ courses",
    },
    { icon: Users, title: "Human Resources", count: "14+ courses" },
    { icon: TrendingUp, title: "Project Management", count: "11+ courses" },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-card to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
              Our Training & Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Comprehensive solutions designed to transform your organisation's
              performance and drive sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-8 lg:gap-12 items-center`}
                >
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14  bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                          <span className="text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="aspect-[4/3]  bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <Icon className="w-24 h-24 text-primary/30" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Course Categories
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our comprehensive range of training programs across
              multiple disciplines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={index}
                  className="bg-card hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12  bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-serif font-bold text-foreground">
                        {category.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.count}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Let's discuss how our training solutions can address your
              organisation's specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/contact">Request a Proposal</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/how-we-work">Learn Our Process</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
