import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Star, ExternalLink } from "lucide-react";

export default function Reviews() {
  const testimonials = [
    {
      title: "Cheryl to the RESCUE!!!",
      text: "I wish I would have consulted with Cheryl before I bought a new Mac, and way before I bought QuickBooks, and even way back when I bought Quicken… But, she made the transition from Quicken for Windows (2004) to QuickBooks for Mac 2016 seem smooth and easy. Our accountant must have forgotten that we had a 2004 version of Quicken, because the transition was nowhere as easy as 'click, click…' like they suggested. But, again, many, many thanks to Cheryl for spending an entire day with me to make sure the transition was as seamless as possible. Seriously, there aren't enough words to express how very grateful I am for your help, experience and expertise… and patience!!",
      author: "Pam S.",
      date: "August 10, 2017",
      industry: "Automotive Body, Paint, Interior, & Glass Repair",
      service: "QuickBooks Setup",
      software: "QuickBooks Desktop for Mac"
    },
    {
      title: "QuickBooks Setup, Training and Bookkeeping Services",
      text: "I have owned or managed multiple businesses since 1980. When I opened my new business in 2014, I really needed help in all areas, especially in today's world of cloud-based computing. Cheryl provided everything and then some quickly, efficiently and affordably. She even made sure I got the best pricing and helped me integrate QuickBooks with other programs needed to run my new business. I would HIGHLY recommend her services.",
      author: "Business Owner",
      date: "May 20, 2016",
      service: "QuickBooks Setup, Training & Bookkeeping"
    },
    {
      title: "QuickBooks Setup and Bookkeeping",
      text: "She was able to set up QuickBooks for our company very easily, keeping it formatted for our own business. She has made QuickBooks easy to use and is right there to help us out if we don't understand. I highly recommend her—she runs this program with confidence and ease.",
      author: "Business Owner",
      date: "September 9, 2013",
      service: "QuickBooks Setup & Bookkeeping"
    },
    {
      title: "Bookkeeping Services",
      text: "Excellent problem-solving abilities. Would recommend to all other business associates.",
      author: "Business Owner",
      date: "November 23, 2012",
      service: "Bookkeeping Services"
    }
  ];

  return (
    <>
      <SEOHead
        title="Client Reviews | Bookkeeping Solutions of Delaware"
        description="Read what Delaware business owners say about Bookkeeping Solutions. Trusted QuickBooks ProAdvisor and bookkeeping services in Newark, Wilmington & Delaware Valley."
        keywords="bookkeeping reviews Delaware, QuickBooks ProAdvisor testimonials, Newark bookkeeper reviews, Delaware bookkeeping testimonials"
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Client Reviews</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                What our clients say about working with Bookkeeping Solutions of Delaware
              </p>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20">
            <div className="container max-w-4xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Client Testimonials & Success Stories
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our reputation is built on the success of the businesses we serve
                </p>
              </div>

              <div className="space-y-8">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <CardTitle className="text-2xl">{testimonial.title}</CardTitle>
                      {testimonial.service && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                            {testimonial.service}
                          </span>
                          {testimonial.industry && (
                            <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">
                              {testimonial.industry}
                            </span>
                          )}
                          {testimonial.software && (
                            <span className="text-xs bg-accent/10 text-accent-foreground px-2 py-1 rounded">
                              {testimonial.software}
                            </span>
                          )}
                        </div>
                      )}
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base mb-4">
                        "{testimonial.text}"
                      </CardDescription>
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <p className="font-medium">{testimonial.author}</p>
                          <p className="text-muted-foreground">{testimonial.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Leave a Review */}
          <section className="py-20 bg-muted/30">
            <div className="container max-w-3xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Leave a Review
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We'd love to hear about your experience! If we've earned your trust, please consider leaving a review on Google. Your feedback helps other Delaware business owners find the bookkeeping support they need.
              </p>
              <Button size="lg" asChild>
                <a 
                  href="https://www.google.com/search?q=bookkeeping+solutions+of+delaware" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Leave a Google Review
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </section>

          {/* Trust Indicators */}
          <section className="py-20">
            <div className="container">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">30+</div>
                  <p className="text-lg text-muted-foreground">Years of Experience</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <p className="text-lg text-muted-foreground">Client Satisfaction</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">Local</div>
                  <p className="text-lg text-muted-foreground">Delaware Business</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Join Our Satisfied Clients?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Get your free one-hour consultation today
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">Schedule Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <a href="tel:6672830692">(667) 283-0692</a>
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

