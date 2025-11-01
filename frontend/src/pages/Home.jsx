import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { MapPin, Clock, Users, Star, Phone } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const Home = () => {
  const topTours = [
    {
      title: "Peggy's Cove Tour",
      price: "$160",
      description: "Visit the iconic lighthouse and stunning coastal views",
      duration: "4 hours",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    },
    {
      title: "Lunenburg Tour",
      price: "$175",
      description: "Explore the colorful UNESCO World Heritage town",
      duration: "5 hours",
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    },
    {
      title: "Combo Tour",
      price: "$200",
      description: "Experience both Peggy's Cove and Lunenburg in a day",
      duration: "8 hours",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center text-center bg-gradient-to-br from-primary to-accent">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80')",
            }}
          />
          <div className="relative z-10 container mx-auto px-4 text-primary-foreground">
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Discover Nova Scotia's Beauty
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Private tours from Halifax with genuine hospitality and
              unforgettable coastal views
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/tours">Explore Tours</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white hover:bg-white/20"
              >
                <a href="tel:+19024027263" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Welcome Message */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6 text-foreground">
              Welcome to Safi Seaside Tours
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the beauty, history, and charm of Nova Scotia with your
              trusted local guide for private and small-group adventures. Led by
              Asif Safi, with over 15 years of global tourism experience, we
              create comfortable, scenic, and memorable tours with genuine
              hospitality and local insight.
            </p>
          </div>
        </section>

        {/* Top Tours Preview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center mb-12">
              Popular Tours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {topTours.map((tour) => (
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1], // spring-like easing
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                    boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
                  }}
                  className="rounded-2xl overflow-hidden bg-background"
                  key={tour.title}
                >
                  <Card className="overflow-hidden transition-all duration-500 bg-background">
                    <div
                      className="h-48 bg-cover bg-center transform transition-transform duration-700 hover:scale-110"
                      style={{ backgroundImage: `url('${tour.image}')` }}
                    />
                    <CardHeader>
                      <CardTitle className="font-playfair text-xl tracking-tight">
                        {tour.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {tour.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{tour.duration}</span>
                        </div>
                        <span className="text-2xl font-bold text-primary">
                          {tour.price}
                        </span>
                      </div>
                      <Button asChild className="w-full">
                        <Link to="/tours">Learn More</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center mb-12">
              Why Choose Safi Seaside Tours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Private & Small Groups
                </h3>
                <p className="text-muted-foreground">
                  Personalized attention and comfort
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  15+ Years Experience
                </h3>
                <p className="text-muted-foreground">
                  Multilingual guide with global expertise
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Door-to-Door Pickup
                </h3>
                <p className="text-muted-foreground">
                  Convenient pickup from your location
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Complimentary Lobster Rolls
                </h3>
                <p className="text-muted-foreground">
                  Authentic Nova Scotia experience
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center mb-12">
              What Our Guests Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Amazing experience! Asif was knowledgeable and made our
                    trip to Peggy's Cove unforgettable."
                  </p>
                  <p className="font-semibold">- Sarah M.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "The combo tour was perfect! Comfortable vehicle, great
                    stories, and the lobster rolls were delicious."
                  </p>
                  <p className="font-semibold">- John D.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Highly recommend! Professional, friendly, and showed us the
                    best of Nova Scotia."
                  </p>
                  <p className="font-semibold">- Emily R.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Ready for Your Nova Scotia Adventure?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Book your private tour today and experience the beauty of Canada's
              Ocean Playground
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Book Your Tour</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
