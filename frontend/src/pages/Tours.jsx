import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Clock, Users, MapPin, Phone } from "lucide-react";

const Tours = () => {
  const tours = [
    {
      title: "Peggy's Cove Tour",
      price: "$160",
      duration: "4 hours",
      groupSize: "1-6 people",
      description: "Experience the iconic Peggy's Cove Lighthouse, one of Canada's most photographed landmarks.",
      highlights: [
        "Visit the famous Peggy's Cove Lighthouse",
        "Walk on ancient glacial rocks",
        "Explore charming fishing village",
        "Stunning coastal photography opportunities",
        "Learn about maritime history and local culture"
      ],
      included: "Door-to-door pickup, comfortable SUV, complimentary Nova Scotia Lobster Roll, bottled water",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    },
    {
      title: "Lunenburg Tour",
      price: "$175",
      duration: "5 hours",
      groupSize: "1-6 people",
      description: "Discover the colorful UNESCO World Heritage town of Lunenburg with its rich maritime heritage.",
      highlights: [
        "Explore UNESCO World Heritage Site",
        "Colorful historic waterfront buildings",
        "Visit the Fisheries Museum of the Atlantic",
        "Stroll through charming downtown streets",
        "See famous tall ships and working harbor"
      ],
      included: "Door-to-door pickup, comfortable SUV, complimentary Nova Scotia Lobster Roll, bottled water",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
    },
    {
      title: "Peggy's Cove + Lunenburg Combo",
      price: "$200",
      duration: "8 hours",
      groupSize: "1-6 people",
      description: "The ultimate Nova Scotia coastal experience combining our two most popular destinations in one full day.",
      highlights: [
        "Visit both Peggy's Cove and Lunenburg",
        "Iconic lighthouse and glacial rocks",
        "UNESCO World Heritage town exploration",
        "Scenic coastal drive with stops",
        "Full day of unforgettable memories"
      ],
      included: "Door-to-door pickup, comfortable SUV, complimentary Nova Scotia Lobster Roll, bottled water, all day guidance",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
    },
    {
      title: "Custom Tours",
      price: "$175-$200",
      duration: "Flexible",
      groupSize: "1-6 people",
      description: "Design your own perfect Nova Scotia adventure with our custom tour options.",
      highlights: [
        "Personalized itinerary based on your interests",
        "Flexible duration and destinations",
        "Visit hidden gems and local favorites",
        "Perfect for special occasions",
        "Professional photography stops"
      ],
      included: "Door-to-door pickup, comfortable SUV, complimentary refreshments, customized experience",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Tours & Experiences
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Choose from our carefully crafted tours or create your own custom adventure
            </p>
          </div>
        </section>

        {/* Tours Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {tours.map((tour, index) => (
                <Card key={tour.title} className="overflow-hidden">
                  <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
                    <div 
                      className={`h-64 md:h-auto bg-cover bg-center ${index % 2 !== 0 ? 'md:order-2' : ''}`}
                      style={{ backgroundImage: `url('${tour.image}')` }}
                    />
                    <div className="p-8">
                      <CardHeader className="p-0 mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-3xl font-playfair">{tour.title}</CardTitle>
                          <span className="text-3xl font-bold text-primary">{tour.price}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {tour.duration}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            {tour.groupSize}
                          </div>
                        </div>
                        <CardDescription className="text-base mt-4">
                          {tour.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">Tour Highlights:</h4>
                          <ul className="space-y-2">
                            {tour.highlights.map((highlight) => (
                              <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mb-6">
                          <h4 className="font-semibold mb-2">What's Included:</h4>
                          <p className="text-sm text-muted-foreground">{tour.included}</p>
                        </div>
                        <Button asChild size="lg" className="w-full">
                          <a href="tel:+19024027263" className="flex items-center justify-center gap-2">
                            <Phone className="h-5 w-5" />
                            Book This Tour
                          </a>
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Info */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Ready to Book Your Tour?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us to reserve your spot or ask any questions. We're here to help create 
              your perfect Nova Scotia experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <a href="tel:+19024027263" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call +1 (902) 402-7263
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://wa.me/19024027263">WhatsApp Us</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tours;
