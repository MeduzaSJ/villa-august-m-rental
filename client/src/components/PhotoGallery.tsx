import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  title: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-hero-pool-WJUcBHi4fxbUu9tPTYZqJH.webp",
    alt: "Pool at Sunset",
    category: "Outdoor",
    title: "Swimming Pool at Sunset",
  },
  {
    id: 2,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-interior-living-WBF9yDE3tfedE2Z5mJghXX.webp",
    alt: "Living Room",
    category: "Interior",
    title: "Elegant Living Room",
  },
  {
    id: 3,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-bedroom-luxury-XDegsRfH2mPEfikEZgLxCF.webp",
    alt: "Master Bedroom",
    category: "Bedroom",
    title: "Luxury Master Bedroom",
  },
  {
    id: 4,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-dining-outdoor-hKQPa6JCgxpznWwHZPJmyB.webp",
    alt: "Outdoor Dining",
    category: "Outdoor",
    title: "Outdoor Dining at Dusk",
  },
  {
    id: 5,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-garden-landscape-NVDi4uJdUw6c9DGLvjKZcG.webp",
    alt: "Garden Landscape",
    category: "Outdoor",
    title: "Mediterranean Garden",
  },
  {
    id: 6,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-kitchen-modern-XrET3uFtZJyxoHkRiAxD9x.webp",
    alt: "Modern Kitchen",
    category: "Interior",
    title: "Modern Luxury Kitchen",
  },
  {
    id: 7,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-bathroom-spa-WwwS7RduAqGjxakSoafPai.webp",
    alt: "Spa Bathroom",
    category: "Bathroom",
    title: "Spa-Inspired Bathroom",
  },
  {
    id: 8,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-terrace-sunset-KEECvUvxyCoAzPW9yCvhUT.webp",
    alt: "Terrace at Sunset",
    category: "Outdoor",
    title: "Panoramic Terrace",
  },
  {
    id: 9,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-pool-daytime-44Us5x4vnhMeqvTRAtYxkm.webp",
    alt: "Pool Daytime",
    category: "Outdoor",
    title: "Crystal Clear Pool",
  },
  {
    id: 10,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/116550868/4wohAhCdhSQ6dmfF4fzGQW/villa-entrance-grand-QFeqryWT7mui2AnjRcQm7i.webp",
    alt: "Grand Entrance",
    category: "Exterior",
    title: "Grand Villa Entrance",
  },
];

const categories = ["All", "Interior", "Bedroom", "Bathroom", "Outdoor", "Exterior"];

export default function PhotoGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const currentImage = filteredImages[currentImageIndex];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Photo Gallery
          </h2>
          <p className="text-lg text-foreground/70">
            Explore the beauty of Villa August through our curated collection of images
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentImageIndex(0);
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-foreground border border-border hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => openLightbox(index)}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                <div className="w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold">{image.title}</h3>
                  <p className="text-sm text-white/70">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Image Count */}
        <div className="text-center text-foreground/70">
          <p className="text-sm">
            Showing {filteredImages.length} of {galleryImages.length} photos
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-secondary transition-colors z-10"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>

          {/* Main Image */}
          <div className="relative w-full max-w-4xl">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="w-full h-auto rounded-lg"
            />

            {/* Image Info */}
            <div className="mt-4 text-white text-center">
              <h3 className="font-serif text-2xl font-bold mb-1">{currentImage.title}</h3>
              <p className="text-white/70">{currentImage.category}</p>
              <p className="text-sm text-white/50 mt-2">
                {currentImageIndex + 1} / {filteredImages.length}
              </p>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-white hover:text-secondary transition-colors p-2"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-white hover:text-secondary transition-colors p-2"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
          </div>

          {/* Keyboard Navigation Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm">
            Press ESC to close or use arrow keys to navigate
          </div>
        </div>
      )}

      {/* Keyboard Navigation */}
      {lightboxOpen && (
        <div
          onKeyDown={(e) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
          }}
          className="hidden"
          tabIndex={-1}
        />
      )}
    </section>
  );
}
