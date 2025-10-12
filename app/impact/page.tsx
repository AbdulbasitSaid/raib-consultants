import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Quote, Building2, Users, TrendingUp } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Impact - Success Stories & Client Testimonials",
  description:
    "See the real results RAIB Consultants delivers: 5,000+ professionals trained, 200+ organizations served, 95% client satisfaction. Read case studies from NGOs, government agencies, and private sector clients.",
  keywords: [
    "training success stories",
    "client testimonials",
    "case studies Nigeria",
    "training impact",
    "organizational transformation results",
    "capacity building outcomes",
  ],
  openGraph: {
    title: "RAIB Impact - Real Results from Organizations We've Transformed",
    description:
      "Explore success stories from NGOs, government agencies, and private sector organizations. 5,000+ professionals trained with 95% client satisfaction.",
  },
};

export default function ImpactPage() {
  const caseStudies = [
    {
      sector: "NGO Sector",
      icon: Users,
      title: "Strengthening Program Management Capacity",
      client: "Leading International Development NGO",
      challenge:
        "The organisation needed to enhance project management capabilities across 50+ staff members to improve program delivery and donor reporting.",
      solution:
        "We designed and delivered a comprehensive 6-month capacity building program covering project planning, monitoring & evaluation, and stakeholder management.",
      results: [
        "Project delivery timelines improved by 35%",
        "Donor satisfaction scores increased from 72% to 91%",
        "Staff confidence in project management skills rose by 68%",
      ],
    },
    {
      sector: "Government",
      icon: Building2,
      title: "Public Financial Management Training",
      client: "State Ministry of Finance",
      challenge:
        "The ministry required training for 120 finance officers on new public financial management regulations and systems.",
      solution:
        "We conducted a series of intensive workshops combining technical training with practical case studies and hands-on system navigation.",
      results: [
        "All 120 officers successfully certified",
        "Budget preparation time reduced by 40%",
        "Financial reporting accuracy improved to 98%",
      ],
    },
    {
      sector: "Private Sector",
      icon: TrendingUp,
      title: "Leadership Development Program",
      client: "Regional Manufacturing Company",
      challenge:
        "The company needed to develop leadership capabilities among middle managers to support rapid business expansion.",
      solution:
        "We implemented a 9-month leadership development program featuring workshops, coaching, and action learning projects.",
      results: [
        "15 managers promoted to senior leadership roles",
        "Employee engagement scores increased by 42%",
        "Operational efficiency improved by 28%",
      ],
    },
  ];

  const testimonials = [
    {
      quote:
        "RAIB Consultants transformed our approach to staff development. Their training programs are practical, engaging, and deliver real results. We've seen significant improvements in our team's performance.",
      author: "Dr. Amina Mohammed",
      position: "Executive Director, Health NGO",
    },
    {
      quote:
        "The capacity building program exceeded our expectations. RAIB's facilitators are knowledgeable, professional, and genuinely invested in our success. Highly recommended.",
      author: "Chukwuma Okafor",
      position: "Director of Finance, Government Agency",
    },
    {
      quote:
        "Working with RAIB was a game-changer for our organisation. They took the time to understand our needs and delivered a customised solution that addressed our specific challenges.",
      author: "Sarah Adeyemi",
      position: "HR Manager, Manufacturing Company",
    },
  ];

  const partners = [
    "United Nations Development Programme",
    "World Bank",
    "African Development Bank",
    "Federal Ministry of Education",
    "Lagos State Government",
    "Nigerian Institute of Management",
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-card to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
              Our Impact
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Real results from organisations we've partnered with to drive
              transformation and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-serif font-bold">
                5,000+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Professionals Trained
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-serif font-bold">
                200+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Organisations Served
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-serif font-bold">
                15+
              </div>
              <div className="text-sm md:text-base opacity-90">
                Sectors Impacted
              </div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-serif font-bold">
                95%
              </div>
              <div className="text-sm md:text-base opacity-90">
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore how we've helped organisations achieve their goals through
              targeted training and capacity building.
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <Card key={index} className="bg-card">
                  <CardContent className="p-8 md:p-10 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-primary uppercase tracking-wider">
                          {study.sector}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mt-1">
                          {study.title}
                        </h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                          Client
                        </h4>
                        <p className="text-muted-foreground">{study.client}</p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                          Challenge
                        </h4>
                        <p className="text-muted-foreground">
                          {study.challenge}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                          Solution
                        </h4>
                        <p className="text-muted-foreground">
                          {study.solution}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                        Results Achieved
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {study.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground font-medium">
                              {result}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hear from organisations that have experienced the RAIB difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-6 md:p-8 space-y-4">
                  <Quote className="w-10 h-10 text-primary/30" />
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Trusted Partners
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're proud to work with leading organisations across sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-card rounded-lg border border-border"
              >
                <p className="text-center text-sm font-medium text-muted-foreground">
                  {partner}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join the hundreds of organisations that have transformed their
              performance with RAIB.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/contact">Start Your Journey</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
