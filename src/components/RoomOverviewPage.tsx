import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Bed } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth } from 'date-fns';

const mockRoomBookings = [
  { roomId: '101', date: '2025-10-25', status: 'occupied', guestName: 'John Doe' },
  { roomId: '101', date: '2025-10-26', status: 'occupied', guestName: 'John Doe' },
  { roomId: '102', date: '2025-10-25', status: 'available', guestName: '' },
  { roomId: '201', date: '2025-10-25', status: 'occupied', guestName: 'Jane Smith' },
  { roomId: '202', date: '2025-10-25', status: 'maintenance', guestName: '' },
  { roomId: '301', date: '2025-10-26', status: 'occupied', guestName: 'Bob Wilson' },
];

const mockRooms = [
  { id: '101', type: 'Deluxe', capacity: 2, price: 150 },
  { id: '102', type: 'Standard', capacity: 2, price: 100 },
  { id: '201', type: 'Suite', capacity: 4, price: 300 },
  { id: '202', type: 'Deluxe', capacity: 2, price: 150 },
  { id: '301', type: 'Standard', capacity: 2, price: 100 },
  { id: '302', type: 'Suite', capacity: 4, price: 300 },
];

export default function RoomOverviewPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 1)); // October 2025

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getBookingStatus = (roomId: string, date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const booking = mockRoomBookings.find(b => b.roomId === roomId && b.date === dateStr);
    return booking?.status || 'available';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      occupied: 'bg-red-500 hover:bg-red-600',
      available: 'bg-green-500 hover:bg-green-600',
      maintenance: 'bg-yellow-500 hover:bg-yellow-600',
    };
    return colors[status] || 'bg-gray-500';
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      occupied: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      maintenance: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    };
    return variants[status] || 'bg-gray-100 text-gray-800';
  };

  const stats = [
    { label: 'Total Rooms', value: mockRooms.length, color: 'text-blue-600' },
    { label: 'Available Today', value: mockRoomBookings.filter(b => b.status === 'available').length, color: 'text-green-600' },
    { label: 'Occupied Today', value: mockRoomBookings.filter(b => b.status === 'occupied').length, color: 'text-red-600' },
    { label: 'Maintenance', value: mockRoomBookings.filter(b => b.status === 'maintenance').length, color: 'text-yellow-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Room Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Calendar view of room availability and bookings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{format(currentDate, 'MMMM yyyy')}</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Room Numbers Header */}
              <div className="flex gap-2 mb-4">
                <div className="w-24 font-semibold text-sm text-gray-600 dark:text-gray-400">Room</div>
                <div className="flex gap-2 flex-wrap">
                  {daysInMonth.map((day) => (
                    <div key={format(day, 'yyyy-MM-dd')} className="w-12 text-center text-xs font-semibold text-gray-600 dark:text-gray-400">
                      {format(day, 'd')}
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Rows */}
              {mockRooms.map((room) => (
                <div key={room.id} className="flex gap-2 mb-3 items-center">
                  <div className="w-24">
                    <div className="font-semibold text-sm">{room.id}</div>
                    <div className="text-xs text-gray-500">{room.type}</div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {daysInMonth.map((day) => {
                      const status = getBookingStatus(room.id, day);
                      return (
                        <button
                          key={format(day, 'yyyy-MM-dd')}
                          className={`w-12 h-12 rounded text-white text-xs font-semibold transition-colors ${getStatusColor(status)}`}
                          title={`${room.id} - ${format(day, 'MMM dd')} - ${status}`}
                        >
                          {format(day, 'd')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 pt-4 border-t flex gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-500 rounded"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Maintenance</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

