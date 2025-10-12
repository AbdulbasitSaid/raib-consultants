import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, Lightbulb, Rocket, LineChart, CheckCircle2 } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "How We Work - Our Proven Training Methodology",
  description:
    "Discover RAIB Consultants' 5-step engagement model: needs assessment, collaborative design, hands-on delivery, structured follow-up, and measurable results. Our proven methodology ensures lasting impact.",
  keywords: [
    "training methodology",
    "needs assessment",
    "capacity building process",
    "training delivery",
    "impact measurement",
    "organizational development process",
  ],
  openGraph: {
    title: "How We Work - RAIB's Proven Training Methodology",
    description:
      "Our structured, collaborative approach ensures your training investment delivers maximum value through needs assessment, customized design, expert delivery, and measurable results.",
  },
}

export default function HowWeWorkPage() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Needs Assessment",
      description:
        "We begin by conducting a thorough analysis of your organisation's current state, challenges, and training needs. This includes stakeholder consultations, skills gap analysis, and understanding your strategic objectives.",
      deliverables: ["Comprehensive needs assessment report", "Skills gap analysis", "Training recommendations"],
    },
    {
      number: "02",
      icon: Lightbulb,
      title: "Collaborative Solution Design",
      description:
        "Working closely with your team, we co-create customised training solutions that align with your goals and context. We design programs that are practical, relevant, and immediately applicable to your work environment.",
      deliverables: [
        "Customised training curriculum",
        "Learning objectives and outcomes",
        "Training schedule and logistics plan",
      ],
    },
    {
      number: "03",
      icon: Rocket,
      title: "Hands-On Delivery",
      description:
        "Our expert facilitators deliver engaging, interactive training sessions using proven adult learning methodologies. We emphasize practical application, real-world scenarios, and active participation to ensure maximum learning retention.",
      deliverables: [
        "Interactive training sessions",
        "Practical exercises and case studies",
        "Training materials and resources",
      ],
    },
    {
      number: "04",
      icon: LineChart,
      title: "Structured Follow-up",
      description:
        "Learning doesn't end when the training does. We provide ongoing support, coaching, and reinforcement activities to ensure participants successfully apply their new skills and knowledge in the workplace.",
      deliverables: ["Post-training coaching sessions", "Implementation support", "Progress monitoring tools"],
    },
    {
      number: "05",
      icon: CheckCircle2,
      title: "Measurable Results",
      description:
        "We work with you to evaluate the impact of our training programs, measuring both learning outcomes and business results. This data-driven approach ensures continuous improvement and demonstrates clear ROI.",
      deliverables: [
        "Impact assessment report",
        "Performance metrics analysis",
        "Recommendations for continuous improvement",
      ],
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-card to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
              How We Work
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Our proven methodology ensures training that delivers lasting impact and measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Our Engagement Model</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We follow a structured, collaborative approach that ensures your training investment delivers maximum
              value and sustainable impact.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative">
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-[60px] top-[120px] w-0.5 h-[calc(100%+3rem)] bg-border" />
                  )}

                  <Card className="relative bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="p-8 md:p-10">
                      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                        {/* Icon and Number */}
                        <div className="flex lg:flex-col items-center lg:items-start gap-4 lg:gap-3">
                          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center flex-shrink-0 relative z-10">
                            <Icon className="w-8 h-8 text-primary-foreground" />
                          </div>
                          <span className="text-5xl font-serif font-bold text-primary/20">{step.number}</span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-4">
                          <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{step.title}</h3>
                          <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>

                          {/* Deliverables */}
                          <div className="pt-4">
                            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                              Key Deliverables
                            </h4>
                            <ul className="space-y-2">
                              {step.deliverables.map((deliverable, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                  <span className="text-muted-foreground">{deliverable}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Our Approach Works */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Why Our Approach Works</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our methodology is built on proven principles that ensure lasting impact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-serif font-bold text-foreground">Customised Solutions</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We don't believe in one-size-fits-all. Every program is tailored to your specific context,
                    challenges, and goals.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-serif font-bold text-foreground">Practical Application</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our training emphasizes hands-on learning with real-world scenarios that participants can
                    immediately apply.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-serif font-bold text-foreground">Collaborative Partnership</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We work closely with your team throughout the process, ensuring buy-in and alignment at every stage.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-serif font-bold text-foreground">Measurable Impact</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We focus on outcomes, not just outputs, with clear metrics to demonstrate the value of our training.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
              Let's Start Your Transformation Journey
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Schedule a free consultation to discuss your training needs and how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">Book a Free Needs Assessment</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/impact">See Our Results</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
