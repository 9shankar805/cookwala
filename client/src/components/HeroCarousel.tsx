import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: "cooks",
    title: "Cooks & Chefs at Home",
    subtitle: "Professional cooking services starting from ₹299",
    desktopImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-new.s3.ap-south-1.amazonaws.com/images/website/homePage/home-page-img-00994796-906b-4310-8420-d70cf7cc542b.jpeg?v=1755858601164",
    mobileImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/chef_service_mobile.png?v=1658245155",
  },
  {
    id: "bartenders",
    title: "Bartenders at Home",
    subtitle: "Expert cocktail makers starting from ₹999",
    desktopImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/bartender_service_desktop.png",
    mobileImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/bartender_service_mobile.png?v=1658245154",
  },
  {
    id: "waiters",
    title: "Waiters & Servers",
    subtitle: "Professional service staff starting from ₹799",
    desktopImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/waiter_service_desktop.png",
    mobileImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/waiter_service_mobile.png?v=1658245154",
  },
  {
    id: "cleaners",
    title: "Kitchen Cleaners",
    subtitle: "Professional cleaning service starting from ₹799",
    desktopImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/cleaner_service_desktop.png",
    mobileImage: "https://www.coox.in/cdn-cgi/image/width=3840/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/homePage/cleaner_service_mobile.png?v=1658245154",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative" data-testid="hero-carousel">
      <div className="relative overflow-hidden">
        {/* Slides */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          data-testid="carousel-slides"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="min-w-full relative"
              data-testid={`slide-${slide.id}`}
            >
              {/* Desktop image */}
              <img
                src={slide.desktopImage}
                alt={slide.title}
                className="w-full h-96 md:h-[500px] object-cover hidden md:block"
                data-testid={`img-desktop-${slide.id}`}
              />
              {/* Mobile image */}
              <img
                src={slide.mobileImage}
                alt={slide.title}
                className="w-full h-80 object-cover md:hidden"
                data-testid={`img-mobile-${slide.id}`}
              />
              
              {/* Overlay and Content */}
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1
                    className="text-3xl md:text-5xl font-bold mb-4"
                    data-testid={`text-slide-title-${slide.id}`}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className="text-lg md:text-xl mb-6"
                    data-testid={`text-slide-subtitle-${slide.id}`}
                  >
                    {slide.subtitle}
                  </p>
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
                    data-testid={`button-book-${slide.id}`}
                    onClick={() => window.location.href = "/api/login"}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-colors"
          onClick={prevSlide}
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        
        <button
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-colors"
          onClick={nextSlide}
          data-testid="button-carousel-next"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
              onClick={() => goToSlide(index)}
              data-testid={`button-carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
