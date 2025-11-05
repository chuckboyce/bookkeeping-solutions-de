import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CERTIFICATIONS } from "@/const";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead, { getLocalBusinessSchema } from "@/components/SEOHead";
import { Award, Heart, Users } from "lucide-react";

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us | Bookkeeping Solutions of Delaware"
        description="Meet the team at Bookkeeping Solutions of Delaware. Family-owned bookkeeping service with 30+ years of experience serving Newark, Wilmington, and the Delaware Valley."
        keywords="bookkeeping Delaware, Cheryl Pullella, QuickBooks ProAdvisor, Newark Delaware bookkeeper, family business"
        schema={getLocalBusinessSchema()}
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Your premier Newark, Delaware bookkeeping service with hometown values and modern expertise
              </p>
            </div>
          </section>

          {/* Company Story */}
          <section className="py-20">
            <div className="container max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Our Story
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground mb-4">
                  Bookkeeping Solutions is your premier Newark, Delaware bookkeeping service. Founded on principles established in 1984, we are devoted to our clients' bookkeeping needs, freeing up their valuable time while delivering dependable, accurate service.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  We understand the challenges small business owners face because we've lived them. What started with a sharp pencil, a pen, and a Dome book has evolved into a modern, technology-driven practice—but our commitment to personal service and local expertise remains unchanged.
                </p>
                <p className="text-lg text-muted-foreground">
                  Serving businesses throughout Newark, Wilmington, and the greater Delaware Valley, we combine hometown values with cutting-edge bookkeeping technology. Whether you're a startup finding your footing or an established business looking to streamline operations, we're here to help you succeed.
                </p>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                What Sets Us Apart
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <Award className="h-12 w-12 text-primary mb-4" />
                    <CardTitle>Expertise</CardTitle>
                    <CardDescription>
                      Advanced QuickBooks ProAdvisor certifications and 30+ years of hands-on experience serving Delaware businesses
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <Heart className="h-12 w-12 text-primary mb-4" />
                    <CardTitle>Personal Touch</CardTitle>
                    <CardDescription>
                      Family-owned business providing friendly, approachable service—we're your neighbors, not a faceless corporation
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <Users className="h-12 w-12 text-primary mb-4" />
                    <CardTitle>Partnership</CardTitle>
                    <CardDescription>
                      We work collaboratively with your CPA or accountant to ensure seamless tax preparation and financial management
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="py-20">
            <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Meet Our Team
              </h2>
              
              {/* Cheryl */}
              <div className="max-w-5xl mx-auto mb-16">
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  <div className="md:col-span-1">
                    <img
                      src="/images/cheryl_pullella_photo.webp"
                      alt="Cheryl Pullella, CB - Certified Bookkeeper"
                      className="rounded-lg shadow-lg w-full"
                    />
                    <div className="mt-4">
                      <h3 className="text-2xl font-bold">Cheryl Pullella, CB</h3>
                      <p className="text-muted-foreground">Founder & Certified Bookkeeper</p>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="prose prose-lg">
                      <p className="text-muted-foreground mb-4">
                        I grew up in Chester County, Pennsylvania and moved to Delaware in 1974 when I married my husband. We recently relocated to Cecil County, Maryland to the home of our dreams, surrounded by woods and nature. I have a deep love of the outdoors, gardening, and thanks to my daughter, kayaking. I enjoy photographing local Delaware and Maryland scenery and wildlife. I adore all animals, especially my two Great Danes who, like Marmaduke, keep me laughing with their antics.
                      </p>
                      <p className="text-muted-foreground mb-4">
                        My bookkeeping career started when my husband opened his business in 1984, armed only with a sharp pencil, a pen, and a Dome book. All invoices and checks were hand-written, and if we needed a copy, there was good old carbon paper. From those humble beginnings, I've built a practice dedicated to helping other small business owners navigate the complexities of modern bookkeeping.
                      </p>
                      <div className="mt-6">
                        <h4 className="font-semibold mb-2">Certifications & Memberships:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Advanced Certified QuickBooks Desktop ProAdvisor</li>
                          <li>• Certified QuickBooks Online ProAdvisor</li>
                          <li>• Certified QuickBooks Enterprise ProAdvisor</li>
                          <li>• TSheets Certified</li>
                          <li>• Member, American Institute of Professional Bookkeepers (AIPB)</li>
                          <li>• Member, National Association of Certified Public Bookkeepers (NACPB)</li>
                          <li>• IRS Registered Payroll Tax Return Preparer (PTIN)</li>
                          <li>• IRS Electronic Filer (EFIN)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Jenn */}
              <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  <div className="md:col-span-1 order-2 md:order-1">
                    <div className="prose prose-lg">
                      <h3 className="text-2xl font-bold mb-2">Jenn Rose</h3>
                      <p className="text-muted-foreground mb-4">Bookkeeping Specialist</p>
                      <p className="text-muted-foreground mb-4">
                        Born and raised in Delaware with a love of the Pennsylvania mountains and lakes, I spend my free time kayaking with my family, tending to my garden, camping, and cooking delicious meals with anyone in the house who will join.
                      </p>
                      <p className="text-muted-foreground">
                        I grew up with my mom, dad, and two brothers. My mom and dad own their own business, so I have seen firsthand how time-consuming payroll, A/R, A/P, and bank updating can be. I currently work side by side with my mom on different aspects of bookkeeping, bringing fresh perspectives and modern approaches to our practice.
                      </p>
                    </div>
                  </div>
                  <div className="md:col-span-2 order-1 md:order-2">
                    <img
                      src="/images/jenn_rose_photo.jpg"
                      alt="Jenn Rose - Bookkeeping Specialist"
                      className="rounded-lg shadow-lg w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Our Certifications
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {CERTIFICATIONS.map((cert, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="bg-card p-4 rounded-lg border w-full aspect-square flex items-center justify-center">
                      <img
                        src={cert.image}
                        alt={cert.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-xs text-center text-muted-foreground mt-2">
                      {cert.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-20">
            <div className="container text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Work Together?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's discuss how we can help your Delaware business thrive
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">Get Your Free Consultation</Link>
              </Button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

