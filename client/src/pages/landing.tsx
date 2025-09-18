import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import ServiceCard from "@/components/ServiceCard";
import OccasionCard from "@/components/OccasionCard";
import ProfessionalCard from "@/components/ProfessionalCard";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const { data: services } = useQuery({
    queryKey: ["/api/services"],
  });

  const { data: upcomingOccasions } = useQuery({
    queryKey: ["/api/occasions/upcoming"],
  });

  const { data: specialOccasions } = useQuery({
    queryKey: ["/api/occasions?category=special"],
  });

  const { data: weddingOccasions } = useQuery({
    queryKey: ["/api/occasions?category=wedding"],
  });

  const { data: topProfessionals } = useQuery({
    queryKey: ["/api/professionals/top-rated"],
  });

  const { data: cities } = useQuery({
    queryKey: ["/api/cities"],
  });

  const { data: cuisines } = useQuery({
    queryKey: ["/api/cuisines"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Carousel */}
      <HeroCarousel />
      
      {/* Home Services */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Home Services
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {services?.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                data-testid={`card-service-${service.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-upcoming-title">
              Upcoming Events
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-upcoming-subtitle">
              Book our services and celebrate
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {upcomingOccasions?.slice(0, 5).map((occasion) => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                data-testid={`card-upcoming-${occasion.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Special Occasions */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-special-title">
              Special Occasions
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-special-subtitle">
              We cater to all kinds of occasions
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {specialOccasions?.slice(0, 12).map((occasion) => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                data-testid={`card-special-${occasion.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Events */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-wedding-title">
              Wedding Events
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-wedding-subtitle">
              Plan your big day with us
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {weddingOccasions?.slice(0, 8).map((occasion) => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                size="small"
                data-testid={`card-wedding-${occasion.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Worldwide Cuisines */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-cuisines-title">
              Worldwide Cuisines
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-cuisines-subtitle">
              Choose from 30+ cuisines and 500+ dishes
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {cuisines?.slice(0, 8).map((cuisine) => (
              <div
                key={cuisine.id}
                className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                data-testid={`card-cuisine-${cuisine.id}`}
              >
                <img
                  src={cuisine.imageUrl || "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400"}
                  alt={cuisine.name}
                  className="w-full h-24 md:h-32 object-cover"
                  data-testid={`img-cuisine-${cuisine.id}`}
                />
                <div className="p-4">
                  <h3 className="font-bold text-center" data-testid={`text-cuisine-name-${cuisine.id}`}>
                    {cuisine.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
              data-testid="button-view-menu"
            >
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Top Rated Professionals */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-professionals-title">
              Top Rated Professionals
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-professionals-subtitle">
              Trained, Verified and Background Checked
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {topProfessionals?.slice(0, 10).map((professional) => (
              <ProfessionalCard
                key={professional.id}
                professional={professional}
                data-testid={`card-professional-${professional.id}`}
              />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
              data-testid="button-view-professionals"
            >
              View More
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-howitworks-title">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-howitworks-subtitle">
              6 Simple Steps to Fresh Home-Cooked Meals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: 1, title: "Select Requirement", description: "Choose your service: Cook, Chef, Bartender, Waiter, or Cleaner" },
              { step: 2, title: "Select Menu", description: "Browse 500+ dishes across 30+ cuisines and customize your menu" },
              { step: 3, title: "Ingredients List Shared", description: "Get a detailed ingredients list and choose to provide or have us deliver" },
              { step: 4, title: "Chef Arrives", description: "Our verified professional arrives at your doorstep on time" },
              { step: 5, title: "Food Cooked Fresh", description: "Watch as your meal is prepared fresh in your own kitchen" },
              { step: 6, title: "Kitchen Cleaned", description: "Enjoy your meal while we clean up the kitchen for you" },
            ].map(({ step, title, description }) => (
              <div key={step} className="text-center" data-testid={`step-${step}`}>
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step}
                </div>
                <h3 className="text-xl font-bold mb-2" data-testid={`text-step-title-${step}`}>
                  {title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-step-description-${step}`}>
                  {description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
              data-testid="button-start-booking"
              onClick={() => window.location.href = "/api/login"}
            >
              Start Booking
            </Button>
          </div>
        </div>
      </section>

      {/* Serving Cities */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-cities-title">
              Serving In
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-cities-subtitle">
              {cities?.length || 20} cities and counting
            </p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {cities?.slice(0, 6).map((city) => (
              <div key={city.id} className="text-center" data-testid={`city-${city.id}`}>
                <img
                  src={city.imageUrl || "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=200"}
                  alt={city.name}
                  className="w-16 h-16 mx-auto rounded-full object-cover mb-2"
                  data-testid={`img-city-${city.id}`}
                />
                <h3 className="font-semibold text-sm" data-testid={`text-city-name-${city.id}`}>
                  {city.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-faq-subtitle">
              Got questions? We've got answers
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "How do I book a chef through COOX?",
                answer: "Simply select your service type, choose your menu, provide event details, and confirm your booking. Our team will handle the rest and send you a confirmation with all details."
              },
              {
                question: "Are all professionals verified and background checked?",
                answer: "Yes, all our professionals undergo thorough verification including background checks, skill assessments, and training programs to ensure you get the best service."
              },
              {
                question: "What if I need to cancel or reschedule my booking?",
                answer: "You can cancel or reschedule your booking up to 4 hours before the scheduled time. Cancellations made within 4 hours may incur a small fee."
              },
              {
                question: "Do I need to provide ingredients or will you bring them?",
                answer: "You can choose either option. We'll provide a detailed ingredients list, and you can either shop for them yourself or opt for our ingredient delivery service for a small additional fee."
              },
              {
                question: "What safety measures do you follow?",
                answer: "All our professionals follow strict hygiene protocols, carry sanitization supplies, and are trained in food safety standards. We also maintain contact tracing for safety purposes."
              }
            ].map((faq, index) => (
              <details key={index} className="bg-card rounded-lg shadow-lg" data-testid={`faq-${index}`}>
                <summary className="p-6 cursor-pointer hover:bg-muted/50 transition-colors duration-200">
                  <h3 className="font-semibold text-lg inline" data-testid={`text-faq-question-${index}`}>
                    {faq.question}
                  </h3>
                </summary>
                <div className="px-6 pb-6 text-muted-foreground">
                  <p data-testid={`text-faq-answer-${index}`}>
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <img
                src="https://www.coox.in/cdn-cgi/image/width=48/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/default/coox_logo.jpg"
                alt="COOX Logo"
                className="h-8 w-auto mb-4"
                data-testid="img-footer-logo"
              />
              <p className="text-sm opacity-80 mb-4" data-testid="text-footer-description">
                Professional home services for all your culinary and hospitality needs. Fresh, convenient, and reliable.
              </p>
            </div>
            
            {/* Services */}
            <div>
              <h3 className="font-bold text-lg mb-4" data-testid="text-footer-services-title">
                Services
              </h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-accent" data-testid="link-footer-cooks">Cooks & Chefs</a></li>
                <li><a href="#" className="hover:text-accent" data-testid="link-footer-bartenders">Bartenders</a></li>
                <li><a href="#" className="hover:text-accent" data-testid="link-footer-waiters">Waiters</a></li>
                <li><a href="#" className="hover:text-accent" data-testid="link-footer-cleaners">Cleaners</a></li>
              </ul>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4" data-testid="text-footer-links-title">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="/menu" className="hover:text-accent" data-testid="link-footer-menu">Menu</a></li>
                <li><a href="/occasions" className="hover:text-accent" data-testid="link-footer-occasions">Occasions</a></li>
                <li><a href="/cuisines" className="hover:text-accent" data-testid="link-footer-cuisines">Cuisines</a></li>
                <li><a href="/professionals" className="hover:text-accent" data-testid="link-footer-professionals">Professionals</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4" data-testid="text-footer-contact-title">
                Contact
              </h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li data-testid="text-footer-phone">📞 +91 98765 43210</li>
                <li data-testid="text-footer-email">✉️ support@coox.in</li>
                <li data-testid="text-footer-location">📍 Delhi NCR, India</li>
              </ul>
            </div>
          </div>
          
          <hr className="border-secondary-foreground/20 my-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p data-testid="text-footer-copyright">
              &copy; 2024 COOX. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent" data-testid="link-footer-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-accent" data-testid="link-footer-terms">Terms of Service</a>
              <a href="#" className="hover:text-accent" data-testid="link-footer-support">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
