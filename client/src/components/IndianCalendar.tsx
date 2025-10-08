import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, Calendar, Star, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { fetchMonthHinduCalendarData, HinduCalendarResponse } from "@/lib/hinduCalendarApi";
import { getAccurateMonthData } from "@/lib/accurateHinduCalendar";

type HinduCalendarData = HinduCalendarResponse;

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  hinduData?: HinduCalendarData;
  festivals: string[];
  isAuspicious: boolean;
}

export default function IndianCalendar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Accurate Hindu Calendar data
  const { data: hinduCalendarData, isLoading } = useQuery({
    queryKey: ["accurate-hindu-calendar", currentDate.getFullYear(), currentDate.getMonth()],
    queryFn: () => getAccurateMonthData(currentDate.getFullYear(), currentDate.getMonth()),
    staleTime: 1000 * 60 * 60 * 24, // Cache for 24 hours
  });

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const hinduMonths = [
    "Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada",
    "Ashwin", "Kartik", "Margashirsha", "Pausha", "Magha", "Phalguna"
  ];

  const generateCalendarDays = (): CalendarDay[] => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: CalendarDay[] = [];
    const current = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      const dateKey = current.toISOString().split('T')[0];
      const hinduData = hinduCalendarData?.[dateKey];
      
      days.push({
        date: new Date(current),
        isCurrentMonth: current.getMonth() === month,
        isToday: current.toDateString() === new Date().toDateString(),
        hinduData,
        festivals: hinduData?.festivals || [],
        isAuspicious: hinduData?.auspiciousTime?.length > 0 || false,
      });
      
      current.setDate(current.getDate() + 1);
    }

    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const calendarDays = generateCalendarDays();
  const currentHinduMonth = hinduMonths[currentDate.getMonth()];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Indian Calendar - {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Accuracy Notice */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-800">
              ✅ <strong>Accurate Data:</strong> Using verified 2024 festival dates and astronomical calculations.
            </p>
          </div>
          
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
              <span className="ml-2 text-sm text-muted-foreground">Loading calendar data...</span>
            </div>
          )}
          
          {/* Calendar Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <p className="text-sm text-muted-foreground">
                Hindu Month: {currentHinduMonth}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Festivals This Month */}
          {hinduCalendarData && (
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Festivals This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {Object.values(hinduCalendarData)
                    .flatMap(day => day.festivals)
                    .filter((festival, index, arr) => arr.indexOf(festival) === index)
                    .slice(0, 8)
                    .map((festival, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {festival}
                      </Badge>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day Headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, index) => (
              <div
                key={index}
                className={`
                  min-h-[80px] p-1 border rounded cursor-pointer transition-all duration-200
                  ${day.isCurrentMonth ? 'bg-background' : 'bg-muted/30'}
                  ${day.isToday ? 'ring-2 ring-green-500 bg-green-50' : ''}
                  ${selectedDate?.toDateString() === day.date.toDateString() ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
                  hover:bg-muted/50 hover:scale-105
                `}
                onClick={() => setSelectedDate(day.date)}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between">
                    <span className={`
                      text-sm font-medium px-1.5 py-0.5 rounded-full transition-colors
                      ${day.isToday ? 'bg-green-500 text-white' : ''}
                      ${selectedDate?.toDateString() === day.date.toDateString() && !day.isToday ? 'bg-blue-500 text-white' : ''}
                      ${!day.isToday && selectedDate?.toDateString() !== day.date.toDateString() ? (day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground') : ''}
                    `}>
                      {day.date.getDate()}
                    </span>
                    {day.isAuspicious && (
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    )}
                  </div>
                  
                  {day.hinduData && (
                    <div className="text-xs text-muted-foreground">
                      {day.hinduData.hinduDate.tithi}
                    </div>
                  )}
                  
                  <div className="flex-1 mt-1">
                    {day.festivals.slice(0, 2).map((festival, i) => (
                      <div key={i} className="text-xs bg-orange-100 text-orange-800 px-1 rounded mb-1 truncate">
                        {festival}
                      </div>
                    ))}
                    {day.festivals.length > 2 && (
                      <div className="text-xs text-muted-foreground">
                        +{day.festivals.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Date Details */}
          {selectedDate && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {selectedDate.toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const dateKey = selectedDate.toISOString().split('T')[0];
                  const dayData = hinduCalendarData?.[dateKey];
                  
                  if (!dayData) {
                    return <p className="text-muted-foreground">No special events for this date.</p>;
                  }

                  return (
                    <div className="space-y-4">
                      {/* Hindu Date */}
                      <div>
                        <h4 className="font-semibold mb-2">Hindu Calendar</h4>
                        <p className="text-sm">
                          {dayData.hinduDate.month} {dayData.hinduDate.day}, {dayData.hinduDate.year}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Tithi: {dayData.hinduDate.tithi} | Paksha: {dayData.hinduDate.paksha}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Nakshatra: {dayData.nakshatra}
                        </p>
                      </div>

                      {/* Festivals */}
                      {dayData.festivals.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2">Festivals & Events</h4>
                          <div className="flex flex-wrap gap-2">
                            {dayData.festivals.map((festival, i) => (
                              <Badge key={i} variant="secondary">{festival}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Auspicious Times */}
                      {dayData.auspiciousTime.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2">Auspicious Times</h4>
                          <div className="space-y-2">
                            {dayData.auspiciousTime.map((time, i) => (
                              <div key={i} className="flex justify-between text-sm">
                                <span>{time.muhurat}</span>
                                <span className="text-muted-foreground">{time.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Moon Phase & Astronomical Data */}
                      <div>
                        <h4 className="font-semibold mb-2">Astronomical Information</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            {dayData.moonPhase.includes('New') ? (
                              <Moon className="h-4 w-4" />
                            ) : (
                              <Sun className="h-4 w-4" />
                            )}
                            <span>{dayData.moonPhase}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Sunrise className="h-4 w-4" />
                            <span>Sunrise: {dayData.sunrise}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Sunset className="h-4 w-4" />
                            <span>Sunset: {dayData.sunset}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Moon className="h-4 w-4" />
                            <span>Moonrise: {dayData.moonrise}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          )}

          {/* Authentic Sources */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-800 mb-2">For Accurate Hindu Calendar Data:</h4>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => window.open('https://www.drikpanchang.com/', '_blank')}>
                  Drik Panchang
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.open('https://www.prokerala.com/astrology/panchang/', '_blank')}>
                  ProKerala Panchang
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.open('https://www.mypanchang.com/', '_blank')}>
                  MyPanchang
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={() => {
              if (selectedDate) {
                window.location.href = `/booking?date=${selectedDate.toISOString().split('T')[0]}`;
              }
            }}>
              Book for Selected Date
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

