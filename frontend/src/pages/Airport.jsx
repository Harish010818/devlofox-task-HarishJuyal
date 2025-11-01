import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plane, Clock, Shield, DollarSign, Phone } from "lucide-react";

const Airport = () => {
  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Airport Transfer Services
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Comfortable, reliable transportation to and from Halifax Stanfield International Airport
            </p>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold mb-6">
                Professional Airport Transportation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Start or end your Nova Scotia journey with stress-free airport transfers. We provide 
                private pick-up and drop-off services with comfortable SUVs and professional drivers 
                who know the area well.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                    <Plane className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Airport Pickup</h3>
                  <p className="text-muted-foreground mb-4">
                    Meet and greet service at arrivals. Your driver will be waiting with a name sign, 
                    ready to help with luggage and get you to your destination comfortably.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Flight tracking for delays</li>
                    <li>✓ Free wait time included</li>
                    <li>✓ Professional meet and greet</li>
                    <li>✓ Luggage assistance</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                    <Clock className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Airport Drop-off</h3>
                  <p className="text-muted-foreground mb-4">
                    Timely pickup from your location with plenty of time to reach the airport. We'll 
                    ensure you arrive relaxed and on schedule for your flight.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ On-time pickup guaranteed</li>
                    <li>✓ Direct route to airport</li>
                    <li>✓ Terminal assistance</li>
                    <li>✓ Comfortable, clean vehicles</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-playfair font-bold text-center mb-12">
              Why Choose Our Airport Service
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Reliable</h3>
                <p className="text-sm text-muted-foreground">
                  Professional drivers with excellent track record
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Punctual</h3>
                <p className="text-sm text-muted-foreground">
                  Always on time, every time
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Affordable</h3>
                <p className="text-sm text-muted-foreground">
                  Competitive rates with no hidden fees
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Comfortable</h3>
                <p className="text-sm text-muted-foreground">
                  Clean, spacious SUVs with AC
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-playfair font-bold text-center mb-8">
              Service Areas
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-6">
                  We provide airport transfer services to and from Halifax Stanfield International 
                  Airport for the following areas:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-muted-foreground">
                    <li>✓ Downtown Halifax</li>
                    <li>✓ Dartmouth</li>
                    <li>✓ Bedford</li>
                    <li>✓ Sackville</li>
                  </ul>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>✓ Eastern Passage</li>
                    <li>✓ Cole Harbour</li>
                    <li>✓ Surrounding areas</li>
                    <li>✓ Custom locations available</li>
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground mt-6">
                  Need service to a different area? Contact us for availability and pricing.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our rates are based on distance and vehicle type. Contact us for an accurate quote 
              for your specific pickup/drop-off location.
            </p>
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-8 pb-8">
                <div className="text-4xl font-bold text-primary mb-2">From $45</div>
                <p className="text-muted-foreground mb-6">Per trip (varies by location)</p>
                <ul className="text-left space-y-2 text-sm text-muted-foreground mb-6">
                  <li>✓ Up to 6 passengers</li>
                  <li>✓ Luggage included</li>
                  <li>✓ Meet and greet service</li>
                  <li>✓ No hidden fees</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Book Your Airport Transfer
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Call us to book your airport transfer or get a quote for your specific route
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

export default Airport;
