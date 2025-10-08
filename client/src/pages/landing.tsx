import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import ServiceCard from "@/components/ServiceCard";
import OccasionCard from "@/components/OccasionCard";
import ProfessionalCard from "@/components/ProfessionalCard";
import { Button } from "@/components/ui/button";
import { getAccurateHinduCalendarData } from "@/lib/accurateHinduCalendar";
import { IMAGES, getFestivalImage } from "@/assets/images";

export default function Landing() {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<Array<{name: string, image: string, date: string}>>([]);
  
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

  // Advanced upcoming festivals calculation
  useEffect(() => {
    const loadUpcomingEvents = async () => {
      const events = [];
      const today = new Date();
      const currentYear = today.getFullYear();
      
      // Comprehensive festival database with lunar calculations
      const festivalDatabase = {
        // Fixed date festivals
        [`${currentYear}-01-14`]: { name: "Makar Sankranti", type: "solar" },
        [`${currentYear}-01-26`]: { name: "Republic Day", type: "national" },
        [`${currentYear}-08-15`]: { name: "Independence Day", type: "national" },
        [`${currentYear}-10-02`]: { name: "Gandhi Jayanti", type: "national" },
        
        // Lunar festivals (calculated dynamically)
        ...calculateLunarFestivals(currentYear)
      };
      
      // Get next 90 days of festivals
      for (let i = 0; i < 90; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() + i);
        const dateKey = checkDate.toISOString().split('T')[0];
        
        if (festivalDatabase[dateKey]) {
          const festival = festivalDatabase[dateKey];
          events.push({
            name: festival.name,
            image: getFestivalImage(festival.name),
            date: formatEventDate(checkDate),
            daysUntil: i,
            type: festival.type,
            description: getFestivalDescription(festival.name)
          });
        }
        
        // Also check for weekly observances
        const weeklyEvents = getWeeklyObservances(checkDate);
        if (weeklyEvents.length > 0 && events.length < 8) {
          weeklyEvents.forEach(event => {
            if (events.length < 8) {
              events.push({
                name: event.name,
                image: getFestivalImage(event.name),
                date: formatEventDate(checkDate),
                daysUntil: i,
                type: 'weekly',
                description: event.description
              });
            }
          });
        }
        
        if (events.length >= 8) break;
      }
      
      // Sort by days until event and take top 4
      const sortedEvents = events
        .sort((a, b) => a.daysUntil - b.daysUntil)
        .slice(0, 4);
      
      setUpcomingEvents(sortedEvents);
    };
    
    loadUpcomingEvents();
  }, []);
  
  // Calculate lunar festivals based on moon phases
  const calculateLunarFestivals = (year: number) => {
    const festivals = {};
    const lunarEvents = [
      { name: "Holi", month: 2, lunarDay: 15 },
      { name: "Ram Navami", month: 3, lunarDay: 9 },
      { name: "Hanuman Jayanti", month: 3, lunarDay: 15 },
      { name: "Akshaya Tritiya", month: 4, lunarDay: 3 },
      { name: "Buddha Purnima", month: 4, lunarDay: 15 },
      { name: "Guru Purnima", month: 6, lunarDay: 15 },
      { name: "Raksha Bandhan", month: 7, lunarDay: 15 },
      { name: "Janmashtami", month: 7, lunarDay: 23 },
      { name: "Ganesh Chaturthi", month: 8, lunarDay: 4 },
      { name: "Navratri Begins", month: 9, lunarDay: 1 },
      { name: "Dussehra", month: 9, lunarDay: 10 },
      { name: "Karva Chauth", month: 10, lunarDay: 4 },
      { name: "Dhanteras", month: 10, lunarDay: 13 },
      { name: "Diwali", month: 10, lunarDay: 15 },
      { name: "Bhai Dooj", month: 10, lunarDay: 17 }
    ];
    
    lunarEvents.forEach(event => {
      const calculatedDate = calculateLunarDate(year, event.month, event.lunarDay);
      if (calculatedDate) {
        festivals[calculatedDate] = { name: event.name, type: "lunar" };
      }
    });
    
    return festivals;
  };
  
  // Advanced lunar date calculation
  const calculateLunarDate = (year: number, month: number, lunarDay: number) => {
    // Simplified lunar calculation - in production use proper astronomical library
    const baseDate = new Date(year, month, 1);
    const lunarCycleStart = new Date(year, 0, 6); // Approximate lunar year start
    const daysSinceStart = Math.floor((baseDate - lunarCycleStart) / (1000 * 60 * 60 * 24));
    const lunarMonthsElapsed = Math.floor(daysSinceStart / 29.53);
    const currentLunarMonth = lunarMonthsElapsed % 12;
    
    if (currentLunarMonth === month) {
      const calculatedDate = new Date(baseDate);
      calculatedDate.setDate(lunarDay + Math.floor(daysSinceStart % 29.53));
      return calculatedDate.toISOString().split('T')[0];
    }
    return null;
  };
  
  // Get weekly observances
  const getWeeklyObservances = (date: Date) => {
    const day = date.getDay();
    const events = [];
    
    if (day === 1) events.push({ name: "Somvar Vrat", description: "Monday fasting for Lord Shiva" });
    if (day === 2) events.push({ name: "Mangalwar", description: "Tuesday prayers for Hanuman" });
    if (day === 4) events.push({ name: "Guruvaar", description: "Thursday prayers for Guru" });
    if (day === 5) events.push({ name: "Shukravar", description: "Friday prayers for Goddess" });
    if (day === 6) events.push({ name: "Shanivar Vrat", description: "Saturday fasting for Shani" });
    
    return events;
  };
  
  // Use centralized festival image mapping
  
  // Get festival descriptions
  const getFestivalDescription = (festival: string) => {
    const descriptions = {
      'Diwali': 'Festival of Lights - Celebrate with traditional sweets and diyas',
      'Holi': 'Festival of Colors - Enjoy colorful celebrations with special dishes',
      'Karva Chauth': 'Fasting festival for married women - Special sargi and feast',
      'Bhai Dooj': 'Brother-Sister bond celebration - Traditional tilak ceremony',
      'Dhanteras': 'Wealth and prosperity day - Gold and silver purchases',
      'Janmashtami': 'Lord Krishna\'s birthday - Midnight celebrations and fasting',
      'Ganesh Chaturthi': 'Lord Ganesha festival - Modak and special prayers',
      'Navratri Begins': '9-day goddess festival - Fasting and dancing celebrations',
      'Dussehra': 'Victory of good over evil - Celebrate with traditional feast',
      'Ram Navami': 'Lord Rama\'s birthday - Special prayers and prasadam'
    };
    
    return descriptions[festival] || 'Traditional Indian festival celebration';
  };
  
  // Format event date with relative timing
  const formatEventDate = (date: Date) => {
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks`;
    
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };



  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Header />
      
      {/* Hero Carousel */}
      <HeroCarousel />
      
      {/* Home Services */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Home Services
            </h2>
          </div>
          
          <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
            {[
              { img: IMAGES.services.cook, title: "Cook", desc: "Home-style cooking" },
              { img: IMAGES.services.chef, title: "Chef", desc: "Professional chef service" },
              { img: IMAGES.services.bartender, title: "Bartender", desc: "Expert bartending" },
              { img: IMAGES.services.waiter, title: "Waiter", desc: "Professional service" }
            ].map((service, i) => (
              <div key={i} className="bg-white border border-gray-200 p-6 rounded-2xl text-center hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer min-w-[140px] flex-shrink-0 group">
                <div className="relative mb-4">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden shadow-lg ring-4 ring-blue-100 group-hover:ring-blue-300 transition-all duration-300">
                    <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                    ✓
                  </div>
                </div>
                <h3 className="font-bold mb-2 text-base text-gray-800">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-left">
            <h1 className="mt-5 text-black text-lg font-bold mb-2">
              <b>Upcoming Events</b>
              <span className="ml-2 text-xs bg-gradient-to-r from-orange-400 to-pink-400 text-white px-2 py-1 rounded-full">
                Live Calendar
              </span>
            </h1>
            <p className="text-muted-foreground text-left mb-4 text-sm">
              Book our services for upcoming festivals and celebrations
              <span className="ml-2 text-xs text-orange-600 font-semibold">
                • Auto-updated • Lunar Calendar • National Holidays
              </span>
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {upcomingEvents.map((occasion, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative">
                    <img
                      alt={occasion.name}
                      loading="lazy"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      src={occasion.image}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                    {occasion.daysUntil !== undefined && (
                      <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        {occasion.daysUntil === 0 ? 'Today' : occasion.daysUntil === 1 ? 'Tomorrow' : `${occasion.daysUntil}d`}
                      </div>
                    )}
                    {occasion.type && (
                      <div className={`absolute top-2 left-2 text-xs px-2 py-1 rounded-full font-semibold ${
                        occasion.type === 'lunar' ? 'bg-purple-500 text-white' :
                        occasion.type === 'solar' ? 'bg-yellow-500 text-white' :
                        occasion.type === 'national' ? 'bg-green-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {occasion.type.charAt(0).toUpperCase() + occasion.type.slice(1)}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-800 mb-1 line-clamp-1">{occasion.name}</h3>
                    <p className="text-xs text-gray-500 mb-1">{occasion.date}</p>
                    {occasion.description && (
                      <p className="text-xs text-gray-400 line-clamp-2">{occasion.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <br />
        </div>
      </section>

      {/* Special Occasions */}
      <section className="py-8 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-left">
            <h1 className="mt-5 text-black text-lg font-bold mb-2">
              <b>Special Occasions</b>
            </h1>
            <p className="text-muted-foreground text-left mb-4 text-sm whitespace-nowrap">
              We cater to all kinds of{" "}
              <a target="_blank" href="/occasions" className="text-blue-600 hover:underline">
                occasions
              </a>
            </p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { name: "Birthday Party", image: IMAGES.occasions.birthdayParty },
              { name: "House Party", image: IMAGES.occasions.houseParty },
              { name: "Inviting Guests", image: IMAGES.occasions.invitingGuests },
              { name: "Pooja Ceremony", image: IMAGES.occasions.poojaCeremony },
              { name: "Anniversary", image: IMAGES.occasions.anniversary },
              { name: "Baby Shower", image: IMAGES.occasions.babyShower },
              { name: "House Warming", image: IMAGES.occasions.houseWarming },
              { name: "Kitty Party", image: IMAGES.occasions.kittyParty },
              { name: "High Tea", image: IMAGES.occasions.highTea },
              { name: "Corporate Event", image: IMAGES.occasions.corporateEvent },
              { name: "Weekend Chill", image: IMAGES.occasions.weekendChill },
              { name: "Other Occasion", image: IMAGES.occasions.otherOccasion }
            ].map((occasion, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative">
                    <img
                      alt={occasion.name}
                      loading="lazy"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      src={occasion.image}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-800">{occasion.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <br />
        </div>
      </section>

      {/* Wedding Events */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-left">
            <h1 className="mt-5 text-black text-lg font-bold mb-2">
              <b>Wedding Events</b>
            </h1>
            <p className="text-muted-foreground text-left mb-4 text-sm whitespace-nowrap">
              Plan your big day with us
            </p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { name: "Bachelor Party", image: IMAGES.wedding.bachelorParty },
              { name: "Hen's Night", image: IMAGES.wedding.hensNight },
              { name: "Roka", image: IMAGES.wedding.roka },
              { name: "Engagement", image: IMAGES.wedding.engagement },
              { name: "Haldi", image: IMAGES.wedding.haldi },
              { name: "Mehendi", image: IMAGES.wedding.mehendi },
              { name: "Wedding", image: IMAGES.wedding.wedding },
              { name: "Reception", image: IMAGES.wedding.reception }
            ].map((occasion, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative">
                    <img
                      alt={occasion.name}
                      loading="lazy"
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      src={occasion.image}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-800">{occasion.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <br />
        </div>
      </section>

      {/* Worldwide Cuisines */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Worldwide Cuisines
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose from 30+ cuisines and 500+ dishes
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-6 mb-8">
            {[
              { name: "North Indian", image: IMAGES.cuisines.northIndian },
              { name: "South Indian", image: IMAGES.cuisines.southIndian },
              { name: "Chinese", image: IMAGES.cuisines.chinese },
              { name: "Continental", image: IMAGES.cuisines.continental },
              { name: "Italian", image: IMAGES.cuisines.italian },
              { name: "Mexican", image: IMAGES.cuisines.mexican },
              { name: "Thai", image: IMAGES.cuisines.thai },
              { name: "Japanese", image: IMAGES.cuisines.japanese }
            ].map((cuisine, i) => (
              <div key={i} className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img src={cuisine.image} alt={cuisine.name} className="w-full h-24 md:h-32 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-center">{cuisine.name}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Top Rated Professionals */}
      <section className="py-8 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Top Rated Professionals
            </h2>
            <p className="text-muted-foreground text-lg">
              Trained, Verified and Background Checked
            </p>
          </div>
          
          <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
            {[
              { name: "Rajesh Kumar", speciality: "Multi Cuisine Chef", experience: 8, rating: "4.8", image: IMAGES.professionals.rajeshKumar },
              { name: "Priya Sharma", speciality: "North Indian Cook", experience: 6, rating: "4.7", image: IMAGES.professionals.priyaSharma },
              { name: "Amit Singh", speciality: "South Indian Chef", experience: 10, rating: "4.9", image: IMAGES.professionals.amitSingh },
              { name: "Sunita Devi", speciality: "Bengali Cook", experience: 7, rating: "4.6", image: IMAGES.professionals.sunitaDevi },
              { name: "Vikram Patel", speciality: "Gujarati Chef", experience: 9, rating: "4.8", image: IMAGES.professionals.vikramPatel }
            ].map((professional, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black text-white rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 min-w-[180px] h-72 flex-shrink-0 flex flex-col justify-center border border-gray-800">
                <div className="relative mb-3">
                  <img src={professional.image} alt={professional.name} className="w-24 h-24 mx-auto object-cover rounded-full border-4 border-green-500 shadow-lg" />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded-full shadow-md">
                    ✓ Verified
                  </div>
                </div>
                <div className="bg-green-500 text-white text-xs px-3 py-1 rounded-full inline-flex items-center mb-3 mx-auto">
                  ⭐ {professional.rating}
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{professional.name}</h3>
                <p className="text-green-400 text-sm font-medium mb-1">{professional.speciality}</p>
                <p className="text-gray-400 text-sm">{professional.experience}+ years exp</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
              View More
            </Button>
          </div>
        </div>
      </section>

      {/* Serving Cities */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Serving In</h2>
            <h6 className="text-muted-foreground text-sm">
              See a list of all <a href="/city" className="text-primary hover:underline">cities</a>
            </h6>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { name: "Delhi", img: IMAGES.cities.delhi },
              { name: "Mumbai", img: IMAGES.cities.mumbai },
              { name: "Bangalore", img: IMAGES.cities.bangalore },
              { name: "Hyderabad", img: IMAGES.cities.hyderabad },
              { name: "Chennai", img: IMAGES.cities.chennai },
              { name: "Pune", img: IMAGES.cities.pune },
              { name: "Kolkata", img: IMAGES.cities.kolkata },
              { name: "Ahmedabad", img: IMAGES.cities.ahmedabad },
              { name: "Jaipur", img: IMAGES.cities.jaipur },
              { name: "Surat", img: IMAGES.cities.surat },
              { name: "Lucknow", img: IMAGES.cities.lucknow },
              { name: "Chandigarh", img: IMAGES.cities.chandigarh },
              { name: "Faridabad", img: IMAGES.cities.faridabad },
              { name: "Ghaziabad", img: IMAGES.cities.ghaziabad },
              { name: "Greater Noida", img: IMAGES.cities.greaterNoida },
              { name: "Gurugram", img: IMAGES.cities.gurugram },
              { name: "Indore", img: IMAGES.cities.indore },
              { name: "Navi Mumbai", img: IMAGES.cities.naviMumbai },
              { name: "Noida", img: IMAGES.cities.noida },
              { name: "Thane", img: IMAGES.cities.thane },
              { name: "Vadodara", img: IMAGES.cities.vadodara }
            ].map((city, i) => (
              <div key={i} className="text-center cursor-pointer hover:opacity-80 transition-opacity">
                <img src={city.img} alt={city.name} className="w-12 h-12 mx-auto rounded-full object-cover mb-2" />
                <p className="text-muted-foreground font-bold text-xs">{city.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & How It Works Section */}
      <section className="py-8 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-4 mb-4">
            <Button 
              onClick={() => setShowFAQ(!showFAQ)}
              variant="outline"
            >
              {showFAQ ? 'Hide' : 'Show'} FAQ
            </Button>
            <Button 
              onClick={() => setShowHowItWorks(!showHowItWorks)}
              variant="outline"
            >
              {showHowItWorks ? 'Hide' : 'Show'} How It Works
            </Button>
          </div>
          
          {showFAQ && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground">
                  Got questions? We've got answers
                </p>
              </div>
              
              <div className="space-y-4">
                {[
                  {
                    question: "How do I book a chef through Cookwala?",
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
                  <details key={index} className="bg-card rounded-lg shadow-lg">
                    <summary className="p-4 cursor-pointer hover:bg-muted/50 transition-colors duration-200">
                      <h3 className="font-semibold text-base inline">{faq.question}</h3>
                    </summary>
                    <div className="px-4 pb-4 text-muted-foreground">
                      <p className="text-sm">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
          
          {showHowItWorks && (
            <div className="mt-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  How It Works
                </h2>
                <p className="text-muted-foreground">
                  6 Simple Steps to Fresh Home-Cooked Meals
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { step: 1, title: "Select Requirement", description: "Choose your service: Cook, Chef, Bartender, Waiter, or Cleaner" },
                  { step: 2, title: "Select Menu", description: "Browse 500+ dishes across 30+ cuisines and customize your menu" },
                  { step: 3, title: "Ingredients List Shared", description: "Get a detailed ingredients list and choose to provide or have us deliver" },
                  { step: 4, title: "Chef Arrives", description: "Our verified professional arrives at your doorstep on time" },
                  { step: 5, title: "Food Cooked Fresh", description: "Watch as your meal is prepared fresh in your own kitchen" },
                  { step: 6, title: "Kitchen Cleaned", description: "Enjoy your meal while we clean up the kitchen for you" },
                ].map(({ step, title, description }) => (
                  <div key={step} className="text-center">
                    <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
                      {step}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{title}</h3>
                    <p className="text-muted-foreground text-sm">{description}</p>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
                  Start Booking
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <img
                src={IMAGES.branding.logo}
                alt="Cookwala Logo"
                className="h-8 w-auto mb-4"
              />
              <p className="text-sm opacity-80 mb-4">
                Professional home services for all your culinary and hospitality needs. Fresh, convenient, and reliable.
              </p>
            </div>
            
            {/* Services */}
            <div>
              <h3 className="font-bold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-accent">Cooks & Chefs</a></li>
                <li><a href="#" className="hover:text-accent">Bartenders</a></li>
                <li><a href="#" className="hover:text-accent">Waiters</a></li>
                <li><a href="#" className="hover:text-accent">Cleaners</a></li>
              </ul>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="/menu" className="hover:text-accent">Menu</a></li>
                <li><a href="/occasions" className="hover:text-accent">Occasions</a></li>
                <li><a href="/cuisines" className="hover:text-accent">Cuisines</a></li>
                <li><a href="/professionals" className="hover:text-accent">Professionals</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li>📞 +91 98765 43210</li>
                <li>✉️ support@cookwala.in</li>
                <li>📍 Delhi NCR, India</li>
              </ul>
            </div>
          </div>
          
          <hr className="border-secondary-foreground/20 my-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p>&copy; 2024 Cookwala. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent">Privacy Policy</a>
              <a href="#" className="hover:text-accent">Terms of Service</a>
              <a href="#" className="hover:text-accent">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}