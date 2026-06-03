import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";

const FORGE_BASE_URL =
  import.meta.env.VITE_FRONTEND_FORGE_API_URL ||
  "https://forge.butterfly-effect.dev";
const MAPS_PROXY_URL = `${FORGE_BASE_URL}/v1/maps/proxy`;
const API_KEY = import.meta.env.VITE_FRONTEND_FORGE_API_KEY;

function loadMapScript() {
  return new Promise(resolve => {
    const script = document.createElement("script");
    script.src = `${MAPS_PROXY_URL}/maps/api/js?key=${API_KEY}&v=weekly&libraries=marker,places,geocoding,geometry`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = () => {
      resolve(null);
      script.remove();
    };
    script.onerror = () => {
      console.error("Failed to load Google Maps script");
    };
    document.head.appendChild(script);
  });
}

declare global {
  interface Window {
    google?: typeof google;
  }
}

export default function LocationMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    // Initialize map when component mounts
    if (mapRef.current && !mapInstance.current) {
      initializeMap();
    }
  }, []);

  const initializeMap = async () => {
    if (!mapRef.current) return;

    // Load Google Maps script first
    await loadMapScript();

    if (!window.google) {
      console.error("Google Maps failed to load");
      return;
    }

    // Villa August M coordinates (Cere, Central Istria, Croatia)
    // Approximate coordinates for Cere, Istria
    const villaLocation = {
      lat: 45.2167,
      lng: 14.1833,
    };

    // Create map
    mapInstance.current = new window.google.maps.Map(mapRef.current, {
      zoom: 13,
      center: villaLocation,
      mapTypeControl: true,
      fullscreenControl: true,
      streetViewControl: true,
      zoomControl: true,
      styles: [
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#e9e9e9" }, { lightness: 17 }],
        },
        {
          featureType: "landscape",
          elementType: "geometry",
          stylers: [{ color: "#f3f3f3" }, { lightness: 20 }],
        },
        {
          featureType: "road.highway",
          elementType: "geometry.fill",
          stylers: [{ color: "#ffffff" }, { lightness: 17 }],
        },
        {
          featureType: "road.arterial",
          elementType: "geometry.fill",
          stylers: [{ color: "#ffffff" }, { lightness: 16 }],
        },
        {
          featureType: "road.local",
          elementType: "geometry.fill",
          stylers: [{ color: "#ffffff" }, { lightness: 16 }],
        },
        {
          featureType: "poi",
          elementType: "geometry",
          stylers: [{ color: "#f1e3c3" }, { lightness: 21 }],
        },
        {
          featureType: "poi.park",
          elementType: "geometry",
          stylers: [{ color: "#dedede" }, { lightness: 21 }],
        },
      ],
    });

    // Add marker for the villa
    if (!window.google) return;

    const marker = new window.google.maps.Marker({
      position: villaLocation,
      map: mapInstance.current,
      title: "Villa August M",
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 12,
        fillColor: "#1B4965",
        fillOpacity: 1,
        strokeColor: "#D4845C",
        strokeWeight: 2,
      },
    });

    // Add info window
    const infoWindow = new window.google.maps.InfoWindow({
      content: `
        <div style="padding: 12px; font-family: Arial, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold; color: #1B4965;">Villa August M</h3>
          <p style="margin: 0 0 4px 0; font-size: 14px; color: #333;">Cere, Central Istria</p>
          <p style="margin: 0; font-size: 13px; color: #666;">Luxury vacation rental</p>
        </div>
      `,
    });

    marker.addListener("click", () => {
      if (mapInstance.current) {
        infoWindow.open(mapInstance.current, marker);
      }
    });

    // Open info window by default
    if (mapInstance.current) {
      infoWindow.open(mapInstance.current, marker);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="h-8 w-8 text-secondary" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Our Location
            </h2>
          </div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Villa August M is located in the charming village of Cere in Central Istria, just 25 minutes from the beautiful Adriatic coast. Explore the map to discover nearby attractions and amenities.
          </p>
        </div>

        {/* Map Container */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-border">
          <div
            ref={mapRef}
            className="w-full h-96 md:h-[500px] bg-muted"
          />
        </div>

        {/* Location Details */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
            <h3 className="font-serif text-xl font-bold mb-2 text-foreground">
              📍 Address
            </h3>
            <p className="text-foreground/70">
              Cere<br />
              Central Istria<br />
              Croatia
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
            <h3 className="font-serif text-xl font-bold mb-2 text-foreground">
              🚗 Nearby Attractions
            </h3>
            <ul className="text-sm text-foreground/70 space-y-1">
              <li>• Rovinj: 20 minutes</li>
              <li>• Pula: 30 minutes</li>
              <li>• Porec: 25 minutes</li>
              <li>• Rabac: 15 minutes</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
            <h3 className="font-serif text-xl font-bold mb-2 text-foreground">
              ✈️ Getting Here
            </h3>
            <p className="text-sm text-foreground/70">
              Closest airport: Pula (50 km)<br />
              Rental car recommended<br />
              Easy highway access
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
