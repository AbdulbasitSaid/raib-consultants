import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Target,
  TrendingUp,
  Award,
  BookOpen,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Home - Professional Training & Organizational Development",
  description:
    "RAIB Consultants delivers transformative training solutions for NGOs, government agencies, and private sector organizations. Over 5,000 participants trained across 200+ organizations.",
  openGraph: {
    title:
      "RAIB Consultants - Professional Training & Organizational Development",
    description:
      "Empowering organizations with transformative training that drives measurable performance improvement. 5,000+ participants trained, 200+ organizations served.",
  },
};

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center bg-gradient-to-br from-card to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/professional-training-workshop-diverse-team.jpg')] bg-cover bg-center opacity-40" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance leading-tight">
              Transforming Organisations Through Tailored Learning and
              Development Solutions
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Empowering NGOs, government agencies, and private sector
              organisations with transformative training that drives measurable
              performance improvement.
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
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold">
                5,000+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Participants Trained
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold">
                200+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Organisations Served
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold">
                15+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Sectors Impacted
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Segments */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Who We Serve
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              RAIB is a strategic partner for organisations committed to growth
              and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground">
                  NGOs
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Strengthening capacity and impact for non-governmental
                  organisations driving social change.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground">
                  Government Agencies
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enhancing public sector performance through targeted training
                  and development programs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground">
                  Private Sector
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Driving business excellence through customised training
                  solutions for corporate growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive solutions designed to transform your organisation's
              performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground">
                  Training Programs
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Hands-on, applied learning experiences tailored to your needs.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground">
                  Capacity Building
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strengthening organisational capabilities for sustainable
                  growth.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground">
                  Organizational Development
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strategic interventions to enhance performance and culture.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground">
                  Technical Assistance
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Expert advisory services for complex organisational
                  challenges.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
              Ready to Transform Your Organisation?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Let's discuss how our tailored training solutions can drive
              measurable results for your team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/contact">Book a Free Needs Assessment</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/impact">See Our Impact</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
