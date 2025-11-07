import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Download, Eye, Calendar } from 'lucide-react';

const mockHistory = [
  { id: 'RES-001', guest: 'John Smith', room: '101', checkIn: '2024-01-01', checkOut: '2024-01-05', nights: 4, amount: 600, status: 'completed', year: 2024 },
  { id: 'RES-002', guest: 'Sarah Johnson', room: '205', checkIn: '2024-01-10', checkOut: '2024-01-15', nights: 5, amount: 1500, status: 'completed', year: 2024 },
  { id: 'RES-003', guest: 'Michael Brown', room: '312', checkIn: '2023-12-20', checkOut: '2023-12-25', nights: 5, amount: 750, status: 'completed', year: 2023 },
  { id: 'RES-004', guest: 'Emily Davis', room: '108', checkIn: '2023-11-15', checkOut: '2023-11-18', nights: 3, amount: 450, status: 'completed', year: 2023 },
  { id: 'RES-005', guest: 'David Wilson', room: '401', checkIn: '2023-10-10', checkOut: '2023-10-12', nights: 2, amount: 600, status: 'cancelled', year: 2023 },
  { id: 'RES-006', guest: 'Lisa Anderson', room: '203', checkIn: '2023-09-05', checkOut: '2023-09-10', nights: 5, amount: 1250, status: 'completed', year: 2023 },
];

export default function ReservationHistory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');

  const filteredHistory = mockHistory.filter(
    (res) =>
      (selectedYear === 'all' || res.year.toString() === selectedYear) &&
      (res.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.room.includes(searchQuery))
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'no-show': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Reservations', value: mockHistory.length, color: 'text-blue-600' },
    { label: 'Completed', value: mockHistory.filter(r => r.status === 'completed').length, color: 'text-green-600' },
    { label: 'Total Revenue', value: `$${mockHistory.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.amount, 0)}`, color: 'text-emerald-600' },
    { label: 'Avg Stay', value: `${Math.round(mockHistory.reduce((sum, r) => sum + r.nights, 0) / mockHistory.length)} nights`, color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reservation History</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            View past reservations and booking records
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <CardTitle>Reservation History</CardTitle>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedYear} onValueChange={setSelectedYear} className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All Time</TabsTrigger>
              <TabsTrigger value="2024">2024</TabsTrigger>
              <TabsTrigger value="2023">2023</TabsTrigger>
              <TabsTrigger value="2022">2022</TabsTrigger>
            </TabsList>
            <TabsContent value={selectedYear}>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reservation ID</TableHead>
                      <TableHead>Guest Name</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                      <TableHead>Nights</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.map((reservation) => (
                      <TableRow key={reservation.id}>
                        <TableCell className="font-medium">{reservation.id}</TableCell>
                        <TableCell>{reservation.guest}</TableCell>
                        <TableCell>{reservation.room}</TableCell>
                        <TableCell>{reservation.checkIn}</TableCell>
                        <TableCell>{reservation.checkOut}</TableCell>
                        <TableCell>{reservation.nights}</TableCell>
                        <TableCell className="font-medium">${reservation.amount}</TableCell>
                        <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Monthly Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['January', 'February', 'March', 'April'].map((month) => (
              <div key={month} className="border rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">{month} 2024</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">
                  {Math.floor(Math.random() * 50) + 10}
                </p>
                <p className="text-xs text-gray-500 mt-1">reservations</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
