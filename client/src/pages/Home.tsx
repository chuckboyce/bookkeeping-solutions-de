import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SERVICES, FAQS, TESTIMONIALS, CERTIFICATIONS } from "@/const";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead, { getLocalBusinessSchema, getFAQSchema } from "@/components/SEOHead";
import { Phone, Mail, CheckCircle2, Star } from "lucide-react";

export default function Home() {
  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      getLocalBusinessSchema(),
      getFAQSchema(FAQS)
    ]
  };

  return (
    <>
      <SEOHead
        title="Bookkeeping Solutions of Delaware | Newark DE Bookkeeping Services"
        description="Professional virtual bookkeeping services for Delaware businesses. QuickBooks ProAdvisor, payroll processing, and tax preparation support in Newark, Wilmington & Delaware Valley."
        keywords="bookkeeping services Newark Delaware, Delaware bookkeeping, QuickBooks ProAdvisor Delaware, virtual bookkeeping, payroll services Delaware"
        schema={combinedSchema}
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative py-32 md:py-40 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="/images/delaware-landscape.jpg"
                alt="Delaware Valley landscape"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75"></div>
            </div>
            
            {/* Content */}
            <div className="container relative z-10">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white">
                  Delaware's Trusted Virtual Bookkeeping Partner
                </h1>
                <p className="text-xl text-white/90 mb-8">
                  Professional bookkeeping services for small businesses in Newark, Wilmington, and the Delaware Valley—with 30+ years of local expertise
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/contact">Get Your Free Consultation</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20" asChild>
                    <a href="tel:6672830692">
                      <Phone className="mr-2 h-4 w-4" />
                      (667) 283-0692
                    </a>
                  </Button>
                </div>
                <p className="text-sm text-white/80 mt-4">
                  <strong>Because time is your most valuable asset</strong>
                </p>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Comprehensive Bookkeeping Services for Delaware Businesses
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  We categorize, organize, and optimize your bookkeeping processes so you can focus on growing your business
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((service, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="text-4xl mb-2">{service.icon}</div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-12">
                <Button size="lg" variant="outline" asChild>
                  <Link href="/services">View All Services</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="py-20">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Why Choose Bookkeeping Solutions?
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-1">30+ Years of Experience</h3>
                        <p className="text-muted-foreground">
                          Serving Delaware businesses since 1984 with proven expertise and local knowledge
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-1">QuickBooks Certified ProAdvisors</h3>
                        <p className="text-muted-foreground">
                          Advanced certifications in Desktop, Online, and Enterprise QuickBooks
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-1">Virtual & Convenient</h3>
                        <p className="text-muted-foreground">
                          All services performed remotely at your convenience—serving Delaware Valley and nationwide
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-1">Personal Service</h3>
                        <p className="text-muted-foreground">
                          Family-owned business providing friendly, professional support—not a faceless corporation
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {CERTIFICATIONS.slice(0, 6).map((cert, index) => (
                    <div key={index} className="bg-card p-4 rounded-lg border flex items-center justify-center">
                      <img
                        src={cert.image}
                        alt={cert.name}
                        className="w-full h-auto object-contain"
                        title={cert.name}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  What Our Clients Say
                </h2>
                <p className="text-lg text-muted-foreground">
                  Trusted by Delaware businesses for over 30 years
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((testimonial, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <CardDescription className="text-base">
                        "{testimonial.text}"
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm font-medium">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button variant="outline" asChild>
                  <Link href="/reviews">Read More Reviews</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20">
            <div className="container max-w-3xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-muted-foreground">
                  Get answers to common questions about our bookkeeping services
                </p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Simplify Your Bookkeeping?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Get your free one-hour consultation today
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">Schedule Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <a href="mailto:cp@BookkeepingSolutions-DE.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

