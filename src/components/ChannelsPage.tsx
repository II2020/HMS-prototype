import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, Globe, TrendingUp } from 'lucide-react';

const mockChannels = [
  { id: '1', name: 'Booking.com', type: 'OTA', status: 'active', bookings: 45, revenue: 12500, commission: 15 },
  { id: '2', name: 'Expedia', type: 'OTA', status: 'active', bookings: 32, revenue: 9800, commission: 18 },
  { id: '3', name: 'Direct Website', type: 'Direct', status: 'active', bookings: 28, revenue: 8400, commission: 0 },
  { id: '4', name: 'Airbnb', type: 'OTA', status: 'active', bookings: 21, revenue: 6300, commission: 12 },
  { id: '5', name: 'Travel Agent', type: 'Agent', status: 'inactive', bookings: 8, revenue: 2400, commission: 10 },
];

const mockGuides = [
  { id: '1', name: 'Carlos Rodriguez', type: 'Tour Guide', languages: ['English', 'Spanish'], rating: 4.8, tours: 156 },
  { id: '2', name: 'Maria Santos', type: 'Driver', languages: ['English', 'Portuguese'], rating: 4.9, tours: 203 },
  { id: '3', name: 'Ahmed Hassan', type: 'Tour Guide', languages: ['English', 'Arabic'], rating: 4.7, tours: 142 },
];

export default function ChannelsPage() {
  const { openModal } = useModal();
  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const totalBookings = mockChannels.reduce((sum, c) => sum + c.bookings, 0);
  const totalRevenue = mockChannels.reduce((sum, c) => sum + c.revenue, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Channels</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage reservation channels and distribution
          </p>
        </div>
        <Button
          onClick={() => openModal('addChannel')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Channel
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <Globe className="h-4 w-4 mr-2" />
              Active Channels
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockChannels.filter(c => c.status === 'active').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">${totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {Math.round(mockChannels.reduce((sum, c) => sum + c.commission, 0) / mockChannels.length)}%
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Distribution Channels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockChannels.map((channel) => (
                  <TableRow key={channel.id}>
                    <TableCell className="font-medium">{channel.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{channel.type}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(channel.status)}</TableCell>
                    <TableCell>{channel.bookings}</TableCell>
                    <TableCell className="font-medium">${channel.revenue.toLocaleString()}</TableCell>
                    <TableCell>{channel.commission}%</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Guides & Drivers</CardTitle>
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Guide
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Languages</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Total Tours</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockGuides.map((guide) => (
                  <TableRow key={guide.id}>
                    <TableCell className="font-medium">{guide.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{guide.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {guide.languages.map(lang => (
                          <Badge key={lang} variant="secondary" className="text-xs">{lang}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        {guide.rating}
                      </div>
                    </TableCell>
                    <TableCell>{guide.tours}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}