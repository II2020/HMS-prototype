import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, PartyPopper, Users, Calendar } from 'lucide-react';

const mockEvents = [
  { id: '1', name: 'Corporate Conference 2024', type: 'Conference', date: '2024-02-15', attendees: 150, package: 'Premium', status: 'confirmed', revenue: 15000 },
  { id: '2', name: 'Wedding Reception', type: 'Wedding', date: '2024-02-20', attendees: 200, package: 'Luxury', status: 'confirmed', revenue: 25000 },
  { id: '3', name: 'Product Launch', type: 'Corporate', date: '2024-02-25', attendees: 80, package: 'Standard', status: 'pending', revenue: 8000 },
  { id: '4', name: 'Birthday Celebration', type: 'Private', date: '2024-03-01', attendees: 50, package: 'Basic', status: 'confirmed', revenue: 3500 },
];

const mockPackages = [
  { id: '1', name: 'Basic Package', price: 50, includes: ['Venue', 'Basic Catering', 'Standard Setup'] },
  { id: '2', name: 'Standard Package', price: 100, includes: ['Venue', 'Full Catering', 'Decoration', 'AV Equipment'] },
  { id: '3', name: 'Premium Package', price: 150, includes: ['Venue', 'Premium Catering', 'Full Decoration', 'AV Equipment', 'Photography'] },
  { id: '4', name: 'Luxury Package', price: 250, includes: ['Everything in Premium', 'Live Entertainment', 'Valet Parking', 'Premium Bar'] },
];

export default function EventsPage() {
  const { openModal } = useModal();
  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      completed: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const totalRevenue = mockEvents.reduce((sum, e) => sum + e.revenue, 0);
  const totalAttendees = mockEvents.reduce((sum, e) => sum + e.attendees, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Create and manage hotel events and packages
          </p>
        </div>
        <Button
          onClick={() => openModal('addEvent')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Event
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <PartyPopper className="h-4 w-4 mr-2" />
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockEvents.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <Users className="h-4 w-4 mr-2" />
              Total Attendees
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalAttendees}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Upcoming
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockEvents.filter(e => e.status === 'confirmed').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">${totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Attendees</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">{event.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{event.type}</Badge>
                    </TableCell>
                    <TableCell>{event.date}</TableCell>
                    <TableCell>{event.attendees}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{event.package}</Badge>
                    </TableCell>
                    <TableCell className="font-medium text-emerald-600">${event.revenue.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(event.status)}</TableCell>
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
            <CardTitle>Event Packages</CardTitle>
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Package
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockPackages.map((pkg) => (
              <Card key={pkg.id} className="border-2 hover:border-emerald-500 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <div className="text-3xl font-bold text-emerald-600">${pkg.price}<span className="text-sm text-gray-500">/person</span></div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <span className="text-emerald-500 mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-4">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}