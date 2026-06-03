import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import PhotoGallery from "@/components/PhotoGallery";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import LocationMap from "@/components/LocationMap";
import { useState } from "react";
import { ChevronDown, MapPin, Users, Bed, Bath, Waves, Utensils, Wifi, Flame, Trees, Mail, Phone } from "lucide-react";

/**
 * Design Philosophy: Mediterranean Luxury Minimalism
 * - Let photography dominate with generous whitespace
 * - Clean typography with serif headings for elegance
 * - Mediterranean blue and terracotta accents
 * - Smooth, intentional interactions
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link with form data
    const mailtoLink = `mailto:lovro95@yahoo.de?subject=Villa August M Booking Inquiry&body=Name: ${formData.name}%0DEmail: ${formData.email}%0DPhone: ${formData.phone}%0DCheck-in: ${formData.checkIn}%0DCheck-out: ${formData.checkOut}%0DGuests: ${formData.guests}%0D%0DMessage:%0D${formData.message}`;
    window.location.href = mailtoLink;
  };

  const amenities = [
    { icon: Waves, name: "Swimming Pool", desc: "36m² crystal clear pool" },
    { icon: Utensils, name: "Stone Grill", desc: "Perfect for group dinners" },
    { icon: Wifi, name: "WiFi", desc: "Stay connected" },
    { icon: Bed, name: "11 Bedrooms", desc: "Sleeps up to 22 guests" },
    { icon: Bath, name: "9 Bathrooms", desc: "Private facilities" },
    { icon: Flame, name: "Fireplace", desc: "Cozy evenings" },
    { icon: Trees, name: "Lush Garden", desc: "Mediterranean plants" },
    { icon: Users, name: "Group Friendly", desc: "Perfect for gatherings" },
  ];

  const attractions = [
    { name: "Rovinj", time: "20 min", desc: "Picturesque coastal town" },
    { name: "Pula", time: "30 min", desc: "Roman amphitheater" },
    { name: "Porec", time: "25 min", desc: "Beach resort & basilica" },
    { name: "Rabac", time: "15 min", desc: "Beautiful pebble beach" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="font-serif text-2xl font-bold text-primary">Villa August M</div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-sm text-foreground hover:text-primary transition-colors">About</a>
            <a href="#amenities" className="text-sm text-foreground hover:text-primary transition-colors">Amenities</a>
            <a href="#gallery" className="text-sm text-foreground hover:text-primary transition-colors">Gallery</a>
            <a href="#availability" className="text-sm text-foreground hover:text-primary transition-colors">Availability</a>
            <a href="#location" className="text-sm text-foreground hover:text-primary transition-colors">Location</a>
            <a href="#booking" className="text-sm text-foreground hover:text-primary transition-colors">Book</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-hero-pool-WJUcBHi4fxbUu9tPTYZqJH.webp"
          alt="Villa August Pool"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white max-w-3xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4">Villa August M</h1>
          <p className="text-xl md:text-2xl mb-8 font-light">Luxury Group Vacation Rental in Central Istria</p>
          <p className="text-lg md:text-xl mb-12 opacity-90">Enchanted Mediterranean Retreat for Families & Friends</p>
          <a href="#booking">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-6">
              Book Your Escape
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="bg-white py-12 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">22</div>
              <div className="text-sm text-muted-foreground">Max Guests</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">11</div>
              <div className="text-sm text-muted-foreground">Bedrooms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">9</div>
              <div className="text-sm text-muted-foreground">Bathrooms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">400m²</div>
              <div className="text-sm text-muted-foreground">Living Space</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">36m²</div>
              <div className="text-sm text-muted-foreground">Pool</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Your Perfect Mediterranean Escape
              </h2>
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                Welcome to Villa August, an enchanted retreat nestled in the heart of Central Istria, Croatia. This magnificent property offers the perfect setting for unforgettable vacation moments with your family or friends.
              </p>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Situated in the picturesque village of Cere, just 25 minutes from the stunning Istrian coastline, Villa August combines modern comfort with authentic Mediterranean charm. The villa features contemporary design elements harmoniously blended with traditional Istrian architecture.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1">✓</span>
                  <span className="text-foreground">Spacious 400m² of luxurious living space</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1">✓</span>
                  <span className="text-foreground">Accommodates up to 22 guests comfortably</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1">✓</span>
                  <span className="text-foreground">Private 36m² swimming pool with sun loungers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1">✓</span>
                  <span className="text-foreground">Stone grill for authentic Mediterranean dining</span>
                </li>
              </ul>
            </div>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-interior-living-WBF9yDE3tfedE2Z5mJghXX.webp"
              alt="Villa Living Room"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-20 bg-white">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
            Everything You Need for Comfort
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <Card key={idx} className="p-6 hover:shadow-lg transition-shadow duration-300">
                  <Icon className="h-8 w-8 text-secondary mb-4" />
                  <h3 className="font-serif text-lg font-bold mb-2 text-foreground">{amenity.name}</h3>
                  <p className="text-sm text-muted-foreground">{amenity.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bedrooms Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-bedroom-luxury-XDegsRfH2mPEfikEZgLxCF.webp"
              alt="Luxury Bedroom"
              className="rounded-lg shadow-lg"
            />
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Comfortable Bedrooms for Everyone
              </h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Each bedroom is thoughtfully decorated with premium bedding and modern amenities. The villa features 11 bedrooms accommodating up to 22 guests, with 9 private bathrooms ensuring comfort and privacy for all.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 rounded-full p-3 flex-shrink-0">
                    <Bed className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">1 Single Bedroom</h3>
                    <p className="text-sm text-muted-foreground">Ground floor, wheelchair accessible with electric care bed on request</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 rounded-full p-3 flex-shrink-0">
                    <Bed className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">10 Double Bedrooms</h3>
                    <p className="text-sm text-muted-foreground">Distributed across ground floor and first floor with private bathrooms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <div id="gallery">
        <PhotoGallery />
      </div>

      {/* Dining Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Outdoor Dining & Entertainment
              </h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                The villa features multiple outdoor spaces perfect for group gatherings. The stone grill area is ideal for authentic Mediterranean barbecues, while the expansive terrace accommodates large dinner parties under the stars.
              </p>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Lush Mediterranean gardens with cypress trees and olive groves create a serene backdrop for your vacation, whether you're relaxing by the pool or enjoying meals with family and friends.
              </p>
            </div>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-dining-outdoor-hKQPa6JCgxpznWwHZPJmyB.webp"
              alt="Outdoor Dining"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Availability Calendar Section */}
      <div id="availability">
        <AvailabilityCalendar />
      </div>

      {/* Location Map Section */}
      <LocationMap />

      {/* Location Section */}
      <section id="location" className="py-20 bg-background">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
            Discover Central Istria
          </h2>
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Villa August is perfectly positioned to explore the best of Istria. Located in the charming village of Cere, home to a beautiful 17th-century church, you're surrounded by authentic Mediterranean culture and natural beauty.
              </p>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Just 25 minutes from the stunning Istrian coast, the villa serves as an ideal base for exploring renowned attractions like Rovinj, Pula, Porec, and Rabac. Experience the magic of unspoiled nature, truffle hunting tours, and world-class Istrian wines.
              </p>
            </div>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-garden-landscape-NVDi4uJdUw6c9DGLvjKZcG.webp"
              alt="Garden Landscape"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {attractions.map((attraction, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-semibold text-secondary">{attraction.time}</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2 text-foreground">{attraction.name}</h3>
                <p className="text-sm text-muted-foreground">{attraction.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Loved by Our Guests
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="text-3xl font-bold text-primary">4.9</div>
              <div className="text-yellow-400">★★★★★</div>
              <div className="text-muted-foreground">10 verified reviews</div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Guest", review: "Perfect location and spotlessly clean! Exceeded all expectations." },
              { name: "Family", review: "Amazing villa for our family reunion. Highly recommended!" },
              { name: "Group", review: "100% would recommend! Best vacation ever!" },
            ].map((item, idx) => (
              <Card key={idx} className="p-6">
                <div className="text-yellow-400 mb-3">★★★★★</div>
                <p className="text-foreground/80 mb-4 italic">"{item.review}"</p>
                <p className="font-semibold text-foreground">— {item.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
            Flexible Pricing
          </h2>
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="text-5xl font-bold text-primary mb-2">€300</div>
              <p className="text-lg text-muted-foreground mb-6">per night (starting price)</p>
              <p className="text-foreground/80 mb-6">Prices vary by season and group size. Includes all utilities, WiFi, and amenities.</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground">Fully equipped villa with modern amenities</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground">All utilities included (electricity, water, heating)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground">WiFi internet access</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground">Free cancellation policy</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-white">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
            Ready to Book Your Escape?
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6 text-foreground">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">Email</p>
                    <a href="mailto:lovro95@yahoo.de" className="text-primary hover:underline">
                      lovro95@yahoo.de
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">Phone / WhatsApp</p>
                    <a href="tel:+385981393405" className="text-primary hover:underline">
                      +385 98 139 3405
                    </a>
                  </div>
                </div>
                <div className="bg-secondary/10 rounded-lg p-6 mt-8">
                  <p className="text-sm font-semibold text-secondary mb-2">✓ BEST PRICE GUARANTEE</p>
                  <p className="text-foreground text-sm">Guaranteed nowhere cheaper for same dates and services</p>
                </div>
                <div className="bg-primary/10 rounded-lg p-6">
                  <p className="text-sm font-semibold text-primary mb-2">⭐ GUEST FAVORITE</p>
                  <p className="text-foreground text-sm">Rated 4.9/5 by verified guests</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Check-in Date</label>
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Check-out Date</label>
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Number of Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {[...Array(23)].map((_, i) => (
                    <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Any special requests or questions?"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg">
                Send Booking Inquiry
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Your inquiry will be sent to lovro95@yahoo.de. You'll receive a response shortly.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-lg font-bold mb-4">Villa August M</h3>
              <p className="text-white/70 text-sm">Luxury vacation rental in Central Istria, Croatia</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="text-white/70 hover:text-white transition-colors">About</a></li>
                <li><a href="#amenities" className="text-white/70 hover:text-white transition-colors">Amenities</a></li>
                <li><a href="#location" className="text-white/70 hover:text-white transition-colors">Location</a></li>
                <li><a href="#booking" className="text-white/70 hover:text-white transition-colors">Book</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="mailto:l.novoselac@gmail.com" className="text-white/70 hover:text-white transition-colors">Email</a></li>
                <li className="text-white/70">Cere, Central Istria</li>
                <li className="text-white/70">Croatia</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Badges</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-white/70">⭐ Guest Favorite (4.9/5)</li>
                <li className="text-white/70">✓ Best Price Guarantee</li>
                <li className="text-white/70">🏡 11+ Years Online</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>© 2024 Villa August M. All rights reserved. | Cere, Central Istria, Croatia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
