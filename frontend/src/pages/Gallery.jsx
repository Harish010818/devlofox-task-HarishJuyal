import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const Gallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      title: "Peggy's Cove Lighthouse",
      description: "The iconic lighthouse on glacial rocks"
    },
    {
      url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      title: "Lunenburg Harbor",
      description: "Colorful UNESCO World Heritage town"
    },
    {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
      title: "Coastal Views",
      description: "Stunning Nova Scotia coastline"
    },
    {
      url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      title: "Scenic Drive",
      description: "Beautiful coastal roads"
    },
    {
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
      title: "Ocean Sunset",
      description: "Golden hour by the Atlantic"
    },
    {
      url: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80",
      title: "Fishing Village",
      description: "Traditional maritime culture"
    },
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      title: "Rocky Coast",
      description: "Ancient glacial formations"
    },
    {
      url: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800&q=80",
      title: "Historic Buildings",
      description: "Preserved maritime heritage"
    },
    {
      url: "https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=800&q=80",
      title: "Harbor Life",
      description: "Working fishing harbors"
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
              Gallery
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Explore the stunning beauty of Nova Scotia through our tours
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <div 
                  key={index} 
                  className="group relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${image.url}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white font-semibold text-xl mb-2">
                        {image.title}
                      </h3>
                      <p className="text-white/90 text-sm">
                        {image.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-playfair font-bold text-center mb-12">
              Experience the Journey
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <p className="text-primary-foreground text-lg">Video Coming Soon</p>
              </div>
              <p className="text-center text-muted-foreground mt-6">
                Watch our guided tours and see why guests love exploring Nova Scotia with Safi Seaside Tours
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Create Your Own Memories
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join us on an unforgettable journey through Nova Scotia's most beautiful destinations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+19024027263"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                Book a Tour
              </a>
              <a 
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-border rounded-md font-medium hover:bg-muted transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
