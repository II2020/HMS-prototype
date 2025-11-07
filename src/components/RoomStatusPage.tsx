import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DoorOpen, DoorClosed, Wrench, Sparkles } from 'lucide-react';

const mockRoomStatus = [
  { floor: 1, rooms: [
    { number: '101', status: 'available', cleanStatus: 'clean' },
    { number: '102', status: 'occupied', cleanStatus: 'clean' },
    { number: '103', status: 'available', cleanStatus: 'clean' },
    { number: '104', status: 'occupied', cleanStatus: 'dirty' },
  ]},
  { floor: 2, rooms: [
    { number: '201', status: 'available', cleanStatus: 'clean' },
    { number: '202', status: 'maintenance', cleanStatus: 'clean' },
    { number: '203', status: 'occupied', cleanStatus: 'clean' },
    { number: '204', status: 'available', cleanStatus: 'cleaning' },
  ]},
  { floor: 3, rooms: [
    { number: '301', status: 'occupied', cleanStatus: 'clean' },
    { number: '302', status: 'available', cleanStatus: 'clean' },
    { number: '303', status: 'occupied', cleanStatus: 'dirty' },
    { number: '304', status: 'available', cleanStatus: 'clean' },
  ]},
];

export default function RoomStatusPage() {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'bg-green-500',
      occupied: 'bg-red-500',
      maintenance: 'bg-yellow-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'available') return <DoorOpen className="h-4 w-4" />;
    if (status === 'occupied') return <DoorClosed className="h-4 w-4" />;
    return <Wrench className="h-4 w-4" />;
  };

  const getCleanBadge = (cleanStatus: string) => {
    const variants: Record<string, string> = {
      clean: 'bg-green-100 text-green-800',
      dirty: 'bg-red-100 text-red-800',
      cleaning: 'bg-blue-100 text-blue-800',
    };
    return <Badge className={variants[cleanStatus]} variant="secondary">{cleanStatus}</Badge>;
  };

  const totalRooms = mockRoomStatus.reduce((sum, floor) => sum + floor.rooms.length, 0);
  const availableRooms = mockRoomStatus.reduce((sum, floor) => 
    sum + floor.rooms.filter(r => r.status === 'available').length, 0);
  const occupiedRooms = mockRoomStatus.reduce((sum, floor) => 
    sum + floor.rooms.filter(r => r.status === 'occupied').length, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Room Status</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Track current status and availability of all rooms
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{availableRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Occupied</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{occupiedRooms}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{Math.round((occupiedRooms / totalRooms) * 100)}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {mockRoomStatus.map((floor) => (
          <Card key={floor.floor}>
            <CardHeader>
              <CardTitle>Floor {floor.floor}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {floor.rooms.map((room) => (
                  <div
                    key={room.number}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-lg">{room.number}</span>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(room.status)}`} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        {getStatusIcon(room.status)}
                        <span className="capitalize">{room.status}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-3 w-3 text-gray-400" />
                        {getCleanBadge(room.cleanStatus)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm">Maintenance</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}