import { useState } from "react";
import { Calendar, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function AvailabilityCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { data: calendarData, isLoading, error } = trpc.calendar.getAvailability.useQuery();

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (day: number, month: number, year: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const isBooked = (day: number): boolean => {
    if (!calendarData?.bookedDates || !Array.isArray(calendarData.bookedDates)) return false;
    const dateStr = formatDate(day, currentMonth.getMonth(), currentMonth.getFullYear());
    return (calendarData.bookedDates as string[]).includes(dateStr);
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const monthName = currentMonth.toLocaleString("default", { month: "long", year: "numeric" });

  return (
    <section className="py-20 bg-white border-t border-border">
      <div className="container">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="h-8 w-8 text-secondary" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Availability Calendar
            </h2>
          </div>
          <p className="text-lg text-foreground/70">
            Check availability and plan your vacation
          </p>
        </div>

        {error && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 flex items-start gap-3 max-w-2xl mx-auto">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-700 text-sm font-semibold mb-1">Calendar Information</p>
              <p className="text-amber-700 text-sm">Calendar sync temporarily unavailable. Please contact the host directly for availability.</p>
            </div>
          </div>
        )}

        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 border border-border">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground">Loading calendar...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handlePrevMonth}
                  className="px-4 py-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                >
                  ← Previous
                </button>
                <h3 className="font-serif text-2xl font-bold text-foreground">{monthName}</h3>
                <button
                  onClick={handleNextMonth}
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
                {days.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const booked = isBooked(day as number);
                  const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                  const isToday = dateObj.toDateString() === new Date().toDateString();
                  const isPast = dateObj < new Date() && !isToday;

                  return (
                    <div
                      key={`day-${day}`}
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
                      {day}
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

              {calendarData?.lastUpdated && (
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  Last updated: {new Date(calendarData.lastUpdated).toLocaleString()}
                </p>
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}
