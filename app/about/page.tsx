import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us - Leading Training & Organizational Development Firm",
  description:
    "Learn about RAIB Consultants, a leading training and organizational development firm dedicated to empowering organisations across Nigeria. Our mission, vision, and core values.",
  openGraph: {
    title: "About RAIB Consultants - Our Mission, Vision & Values",
    description:
      "RAIB Consultants is your strategic partner in organisational growth and transformation. Learn about our commitment to integrity, impact, innovation, and excellence.",
  },
}

export default function AboutPage() {
  const values = [
    {
      title: "Integrity",
      description: "We uphold the highest standards of honesty and ethical conduct in all our engagements.",
    },
    {
      title: "Impact",
      description: "We focus on delivering measurable results that transform organisations and communities.",
    },
    {
      title: "Innovation",
      description: "We continuously evolve our methodologies to meet the changing needs of our clients.",
    },
    {
      title: "Excellence",
      description: "We are committed to delivering world-class training and consulting services.",
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-card to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
              About RAIB Consultants
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Your strategic partner in organisational growth and transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Who We Are</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  RAIB Consultants Et'el Nig. Ltd. is a leading training and organizational development firm dedicated
                  to empowering organisations across Nigeria and beyond. Since our inception, we have been at the
                  forefront of delivering transformative learning solutions that drive measurable performance
                  improvement.
                </p>
                <p>
                  We work with NGOs, government agencies, and private sector organisations, providing tailored training
                  programs, capacity building initiatives, and strategic advisory services. Our approach is rooted in
                  practical, hands-on learning that ensures participants can immediately apply new skills and knowledge
                  to their work.
                </p>
                <p>
                  What sets RAIB apart is our commitment to understanding each client's unique context and challenges.
                  We don't believe in one-size-fits-all solutions. Instead, we collaborate closely with our clients to
                  design and deliver programs that address their specific needs and deliver lasting impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Our Core Values</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="bg-card">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div className="space-y-2">
                        <h3 className="text-xl font-serif font-bold text-foreground">{value.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To deliver transformative training solutions that empower organisations and drive measurable performance
                improvement across all sectors.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the leading catalyst for organisational excellence in Nigeria and Africa, recognized for our
                innovative approach to learning and development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Message */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8 md:p-12 space-y-6">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                  A Message from Our Leadership
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    "At RAIB Consultants, we believe that every organisation has the potential for greatness. Our role
                    is to unlock that potential through targeted, practical training that delivers real results."
                  </p>
                  <p>
                    "Over the years, we've had the privilege of working with hundreds of organisations, training
                    thousands of professionals, and witnessing firsthand the transformative power of quality learning
                    and development. This drives us to continuously innovate and improve our offerings."
                  </p>
                  <p>"We look forward to partnering with you on your journey to organisational excellence."</p>
                </div>
                <div className="pt-4">
                  <p className="font-semibold text-foreground">The RAIB Leadership Team</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
