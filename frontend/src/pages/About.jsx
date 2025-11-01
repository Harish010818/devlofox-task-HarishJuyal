import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Heart, Globe, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              About Safi Seaside Tours
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Your trusted local guide for unforgettable Nova Scotia adventures
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
              <p className="mb-6">
                Safi Seaside Tours was founded with a passion for sharing the natural beauty and rich 
                history of Nova Scotia with visitors from around the world. What started as a love for 
                travel and meeting people has grown into a trusted tour company that specializes in 
                creating personalized, memorable experiences along Nova Scotia's stunning coastline.
              </p>
              <p className="mb-6">
                We believe that travel is more than just seeing places—it's about connecting with the 
                land, the people, and the stories that make each destination unique. That's why every 
                tour we offer is designed with care, comfort, and genuine hospitality at its heart.
              </p>
              <p>
                From the iconic Peggy's Cove Lighthouse to the colorful streets of Lunenburg, we take 
                pride in showcasing the very best of Nova Scotia through the eyes of a local guide who 
                truly loves this place.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-playfair font-bold mb-12 text-center">
              Our Mission & Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardContent className="pt-8 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Genuine Hospitality</h3>
                  <p className="text-muted-foreground">
                    We treat every guest like family, ensuring comfort and care throughout your journey
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-8 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Local Expertise</h3>
                  <p className="text-muted-foreground">
                    Deep knowledge of Nova Scotia's history, culture, and hidden gems
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-8 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">Quality Experience</h3>
                  <p className="text-muted-foreground">
                    Small groups, comfortable vehicles, and personalized attention to detail
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Meet Asif */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
                Meet Your Guide: Asif Safi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="aspect-square bg-gradient-to-br from-primary to-accent rounded-lg" />
                <div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    With over 15 years of experience in global tourism, Asif Safi brings a wealth of 
                    knowledge and passion to every tour. As a multilingual guide fluent in English and 
                    several other languages, Asif connects with guests from all corners of the world.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Having worked in tourism across different countries, Asif understands what makes a 
                    tour truly memorable—it's the personal touch, the local stories, and the genuine 
                    care for each guest's experience.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When you tour with Asif, you're not just seeing Nova Scotia—you're experiencing it 
                    through the eyes of someone who calls it home and loves sharing its beauty with others.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Why Choose Safi Seaside Tours?
            </h2>
            <ul className="text-left space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Private and small-group tours for personalized attention</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Door-to-door pickup service from Halifax and surrounding areas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Comfortable, clean vehicles with air conditioning</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Complimentary Nova Scotia Lobster Rolls included</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Multilingual guide with 15+ years of tourism experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl">✓</span>
                <span>Flexible itineraries and custom tour options available</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
