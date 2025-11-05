import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS_INFO } from "@/const";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (in production, this would send to a backend)
    setTimeout(() => {
      toast.success("Thank you for your message! We'll get back to you within one business day.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Bookkeeping Solutions of Delaware"
        description="Contact Bookkeeping Solutions for your free consultation. Call (667) 283-0692 or visit us in Elkton, MD. Serving Newark, Wilmington & Delaware Valley."
        keywords="contact bookkeeper Delaware, bookkeeping consultation Newark, QuickBooks help Delaware, Elkton MD bookkeeper"
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Ready to simplify your bookkeeping? Get in touch for your free consultation
              </p>
            </div>
          </section>

          {/* Contact Form & Info */}
          <section className="py-20">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div>
                  <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                  <Card>
                    <CardHeader>
                      <CardTitle>Free One-Hour Consultation</CardTitle>
                      <CardDescription>
                        Fill out the form below and we'll get back to you within one business day
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your.email@example.com"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(123) 456-7890"
                          />
                        </div>
                        <div>
                          <Label htmlFor="company">Company Name</Label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your business name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder="Tell us about your bookkeeping needs..."
                            rows={5}
                          />
                        </div>
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Information */}
                <div>
                  <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <CardTitle className="text-lg mb-2">Phone</CardTitle>
                            <div className="space-y-1 text-muted-foreground">
                              <p>
                                <strong>Office:</strong>{" "}
                                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-primary">
                                  {BUSINESS_INFO.phone}
                                </a>
                              </p>
                              <p>
                                <strong>Cheryl (Mobile):</strong>{" "}
                                <a href="tel:3026505058" className="hover:text-primary">
                                  (302) 650-5058
                                </a>
                              </p>
                              <p>
                                <strong>Jenn (Mobile):</strong>{" "}
                                <a href="tel:4439452657" className="hover:text-primary">
                                  (443) 945-2657
                                </a>
                              </p>
                              <p>
                                <strong>Fax:</strong> (302) 635-1810
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <CardTitle className="text-lg mb-2">Email</CardTitle>
                            <a 
                              href={`mailto:${BUSINESS_INFO.email}`}
                              className="text-muted-foreground hover:text-primary break-all"
                            >
                              {BUSINESS_INFO.email}
                            </a>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <CardTitle className="text-lg mb-2">Address</CardTitle>
                            <p className="text-muted-foreground">
                              {BUSINESS_INFO.address.full}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-start space-x-4">
                          <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <CardTitle className="text-lg mb-2">Hours</CardTitle>
                            <div className="text-muted-foreground space-y-1">
                              <p>{BUSINESS_INFO.hours.weekday}</p>
                              <p>{BUSINESS_INFO.hours.weekend}</p>
                              <p className="text-sm italic mt-2">
                                Virtual consultations available by appointment
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Service Area */}
          <section className="py-20 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="text-3xl font-bold mb-6 text-center">Service Area</h2>
              <p className="text-lg text-muted-foreground text-center mb-8">
                While our office is located in Elkton, MD, we proudly serve businesses throughout:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {BUSINESS_INFO.serviceArea.map((area, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{area}</CardTitle>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* What to Expect */}
          <section className="py-20">
            <div className="container max-w-4xl">
              <h2 className="text-3xl font-bold mb-6 text-center">What to Expect</h2>
              <p className="text-lg text-muted-foreground text-center mb-8">
                When you contact us, you can expect:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Prompt Response</CardTitle>
                    <CardDescription>
                      We respond to all inquiries within one business day
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Friendly Service</CardTitle>
                    <CardDescription>
                      Professional, approachable support from real people who care
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">No-Pressure Consultation</CardTitle>
                    <CardDescription>
                      Free one-hour consultation with no obligation
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Transparent Pricing</CardTitle>
                    <CardDescription>
                      Clear, customized pricing based on your specific needs
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

