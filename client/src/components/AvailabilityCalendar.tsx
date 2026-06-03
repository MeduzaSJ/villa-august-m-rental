import { useState, useEffect } from "react";
import { Calendar, AlertCircle } from "lucide-react";

interface BookedDate {
  start: Date;
  end: Date;
}

export default function AvailabilityCalendar() {
  const [bookedDates, setBookedDates] = useState<BookedDate[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCalendarData();
  }, []);

  const fetchCalendarData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch iCal data from the provided URL
      const icalUrl = "http://www.fewo-direkt.de/icalendar/b25e2d04980d446881e830ab6701a9cc.ics";
      
      // Using a CORS proxy to handle cross-origin requests
      const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(icalUrl)}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch calendar data");
      }

      const icalData = await response.text();
      const events = parseICalData(icalData);
      setBookedDates(events);
    } catch (err) {
      console.error("Error fetching calendar:", err);
      setError("Unable to load availability calendar. Please check back later.");
    } finally {
      setLoading(false);
    }
  };

  const parseICalData = (icalText: string): BookedDate[] => {
    const events: BookedDate[] = [];
    const lines = icalText.split("\n");
    let currentEvent: { start?: string; end?: string } = {};

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.startsWith("DTSTART")) {
        const dateStr = line.split(":")[1];
        currentEvent.start = dateStr;
      }

      if (line.startsWith("DTEND")) {
        const dateStr = line.split(":")[1];
        currentEvent.end = dateStr;
      }

      if (line === "END:VEVENT" && currentEvent.start && currentEvent.end) {
        events.push({
          start: parseICalDate(currentEvent.start),
          end: parseICalDate(currentEvent.end),
        });
        currentEvent = {};
      }
    }

    return events;
  };

  const parseICalDate = (dateStr: string): Date => {
    // Handle both YYYYMMDD and YYYYMMDDTHHMMSS formats
    if (dateStr.includes("T")) {
      const [date, time] = dateStr.split("T");
      const year = parseInt(date.substring(0, 4));
      const month = parseInt(date.substring(4, 6)) - 1;
      const day = parseInt(date.substring(6, 8));
      const hours = parseInt(time.substring(0, 2));
      const minutes = parseInt(time.substring(2, 4));
      return new Date(year, month, day, hours, minutes);
    } else {
      const year = parseInt(dateStr.substring(0, 4));
      const month = parseInt(dateStr.substring(4, 6)) - 1;
      const day = parseInt(dateStr.substring(6, 8));
      return new Date(year, month, day);
    }
  };

  const isDateBooked = (date: Date): boolean => {
    return bookedDates.some((booking) => {
      const checkDate = new Date(date);
      checkDate.setHours(0, 0, 0, 0);
      const bookingStart = new Date(booking.start);
      bookingStart.setHours(0, 0, 0, 0);
      const bookingEnd = new Date(booking.end);
      bookingEnd.setHours(0, 0, 0, 0);
      return checkDate >= bookingStart && checkDate < bookingEnd;
    });
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthName = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  // Add empty cells for days before the month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Add days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
  }

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="h-8 w-8 text-secondary" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Availability Calendar
            </h2>
          </div>
          <p className="text-lg text-foreground/70">
            Check real-time availability and book your dates
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 border border-border">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={previousMonth}
              className="px-4 py-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
            >
              ← Previous
            </button>
            <h3 className="font-serif text-2xl font-bold text-foreground">{monthName}</h3>
            <button
              onClick={nextMonth}
              className="px-4 py-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
            >
              Next →
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center font-semibold text-foreground/70 py-2">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {days.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              const booked = isDateBooked(date);
              const isToday =
                date.toDateString() === new Date().toDateString();
              const isPast = date < new Date() && !isToday;

              return (
                <div
                  key={date.toISOString()}
                  className={`aspect-square flex items-center justify-center rounded-lg font-semibold text-sm transition-all ${
                    isPast
                      ? "bg-muted text-muted-foreground cursor-not-allowed"
                      : booked
                      ? "bg-red-100 text-red-700 border-2 border-red-300"
                      : isToday
                      ? "bg-primary text-white border-2 border-primary"
                      : "bg-green-50 text-green-700 border-2 border-green-200 hover:bg-green-100"
                  }`}
                  title={booked ? "Booked" : "Available"}
                >
                  {date.getDate()}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-50 border-2 border-green-200 rounded"></div>
                <span className="text-sm text-foreground">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-100 border-2 border-red-300 rounded"></div>
                <span className="text-sm text-foreground">Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-primary rounded"></div>
                <span className="text-sm text-foreground">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-muted rounded"></div>
                <span className="text-sm text-foreground">Past</span>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="mt-6 text-center">
              <p className="text-muted-foreground text-sm">Loading calendar data...</p>
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-8 p-4 bg-secondary/10 rounded-lg text-center">
            <p className="text-foreground mb-3">
              Ready to book? Select your dates and send us an inquiry.
            </p>
            <a href="#booking">
              <button className="px-6 py-2 bg-secondary hover:bg-secondary/90 text-white rounded-lg font-semibold transition-colors">
                Send Booking Inquiry
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
