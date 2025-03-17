import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef();
  const sectionRef = useRef(null);

  // Initialize EmailJS with your user ID in a useEffect hook
  useEffect(() => {
    // Make sure to replace 'YOUR_USER_ID' with your actual EmailJS user ID
    // emailjs.init("YOUR_USER_ID");

    setIsVisible(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace these with your actual EmailJS service, template, and user IDs
      const result = await emailjs.sendForm(
        'service_226r9io',
        'template_xtkxvgr',
        formRef.current,
        'fcjEy6gtr_yqAOTeT'
      );

      console.log('Message sent successfully:', result.text);
      setIsSubmitting(false);
      setIsSubmitted(true);

      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
        variant: "default",
      });

      // Reset form after some time
      setTimeout(() => {
        setIsSubmitted(false);
        e.target.reset();
      }, 5000);

    } catch (error) {
      console.error('Error sending message:', error);
      setIsSubmitting(false);

      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly via email.",
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-accent">
        <div className="container px-4 mx-auto">
          <div
            className={cn(
              "max-w-3xl mx-auto text-center space-y-6 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-2">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have a question or want to work together? Reach out to us and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={sectionRef} className="py-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div
              className={cn(
                "space-y-8 transition-all duration-700 delay-300",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <div>
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8">
                  Feel free to reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium mb-1">Our Address</h3>
                    <p className="text-muted-foreground">
                      36 Hall Road, Chadwell Heath, Romford, RM6 4LJ
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium mb-1">Phone Number</h3>
                    <p className="text-muted-foreground">020 3026 4774</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium mb-1">Email Address</h3>
                    <p className="text-muted-foreground">info@6soft.co.uk</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-10">
                <h3 className="text-lg font-medium mb-4">Find Us</h3>
                <div className="rounded-lg overflow-hidden border border-border h-64">
                  <iframe
                    title="6Soft Ltd Location"
                    className="w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.4541880085673!2d0.1240287156736388!3d51.5398269796422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a6cc78aa6b13%3A0xa0a4e883f10d8b97!2s36%20Hall%20Rd%2C%20Chadwell%20Heath%2C%20Romford%20RM6%204LJ%2C%20UK!5e0!3m2!1sen!2sus!4v1645509432008!5m2!1sen!2sus"
                    frameBorder="0"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={cn(
                "transition-all duration-700 delay-500",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <div className="bg-card rounded-lg p-8 border border-border shadow-sm">
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>

                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <CheckCircle className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. We'll get back to you as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="user_name" // Name that EmailJS expects
                        placeholder="Your full name"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="user_email" // Name that EmailJS expects
                        type="email"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message" // Name that EmailJS expects
                        placeholder="How can we help you?"
                        rows={5}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container px-4 mx-auto">
          <div
            className={cn(
              "max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Need a customized solution?
            </h2>
            <p className="text-xl text-muted-foreground">
              Our team can create a tailored service package to meet your specific business requirements.
            </p>
            <Button size="lg" className="rounded-full">
              <Link to="/services" className="flex items-center">
                View Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;