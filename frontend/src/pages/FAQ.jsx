import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I book a tour?",
      answer: "You can book by calling us at +1 (902) 402-7263, sending a WhatsApp message, or emailing info@safiseasidetours.ca. We recommend booking at least 24-48 hours in advance to ensure availability."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We offer free cancellation up to 24 hours before your scheduled tour. Cancellations made less than 24 hours before the tour may be subject to a cancellation fee. Weather-related cancellations are handled on a case-by-case basis."
    },
    {
      question: "Are meals included in the tour?",
      answer: "Yes! All of our tours include complimentary Nova Scotia Lobster Rolls as part of your authentic seaside experience. We also provide bottled water. If you have dietary restrictions or allergies, please let us know when booking."
    },
    {
      question: "Where do you pick up from?",
      answer: "We offer door-to-door pickup service from most locations in Halifax and surrounding areas including Dartmouth, Bedford, and Sackville. When you book, we'll confirm your exact pickup location and time."
    },
    {
      question: "What time do tours start?",
      answer: "Tour start times are flexible and can be customized to your schedule. Most tours begin between 9:00 AM and 10:00 AM, but we can accommodate different times based on your preferences and availability."
    },
    {
      question: "How many people can join a tour?",
      answer: "Our tours accommodate 1-6 people in comfortable SUVs. This ensures a personalized, intimate experience with plenty of room for everyone. For larger groups, please contact us to discuss options."
    },
    {
      question: "What should I bring on the tour?",
      answer: "We recommend bringing comfortable walking shoes, weather-appropriate clothing (layers are good), sunscreen, a camera, and any personal items you might need. We provide water and handle all transportation."
    },
    {
      question: "Is the tour suitable for children and elderly?",
      answer: "Yes! Our tours are family-friendly and suitable for all ages. We can adjust the pace and activities based on your group's needs. Please let us know if anyone in your group has mobility concerns so we can plan accordingly."
    },
    {
      question: "What happens if the weather is bad?",
      answer: "Nova Scotia weather can be unpredictable! We monitor conditions closely and will contact you if we need to reschedule due to severe weather. Light rain doesn't usually affect our tours, and we provide guidance on appropriate clothing."
    },
    {
      question: "Do you offer tours in other languages?",
      answer: "Yes! Our guide Asif is multilingual and can conduct tours in several languages. Please mention your language preference when booking so we can accommodate your needs."
    },
    {
      question: "Can we customize our tour itinerary?",
      answer: "Absolutely! We offer custom tour options where you can choose specific destinations and activities. Contact us to discuss your interests and we'll create a personalized itinerary just for you."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards, and e-transfer. Payment can be made at the time of booking or at the end of your tour. We'll provide all payment details when you book."
    },
    {
      question: "Is gratuity included?",
      answer: "Gratuity is not included in the tour price but is always appreciated if you enjoyed your experience. Standard gratuity is 15-20% if you wish to tip your guide."
    },
    {
      question: "How long are the tours?",
      answer: "Tour durations vary: Peggy's Cove (4 hours), Lunenburg (5 hours), Combo Tour (8 hours), and Custom Tours (flexible). These times include pickup, tour activities, and drop-off."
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
              Frequently Asked Questions
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Everything you need to know about touring with Safi Seaside Tours
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Still Have Questions?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Can't find the answer you're looking for? We're here to help! Contact us and we'll get 
              back to you as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+19024027263"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                Call Us
              </a>
              <a 
                href="mailto:info@safiseasidetours.ca"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-border rounded-md font-medium hover:bg-muted transition-colors"
              >
                Email Us
              </a>
              <a 
                href="https://wa.me/19024027263"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-border rounded-md font-medium hover:bg-muted transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
