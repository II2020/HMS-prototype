import { useState } from 'react';
import { useModal } from '@/contexts/ModalContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, MoreVertical, Edit, Trash2, CheckCircle, XCircle, Plus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface Reservation {
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  totalAmount: number;
}

const mockReservations: Reservation[] = [
  {
    id: '1',
    guestName: 'John Smith',
    roomNumber: '101',
    checkIn: '2024-01-15',
    checkOut: '2024-01-18',
    status: 'confirmed',
    totalAmount: 450,
  },
  {
    id: '2',
    guestName: 'Sarah Johnson',
    roomNumber: '205',
    checkIn: '2024-01-14',
    checkOut: '2024-01-20',
    status: 'checked-in',
    totalAmount: 890,
  },
  {
    id: '3',
    guestName: 'Michael Brown',
    roomNumber: '312',
    checkIn: '2024-01-10',
    checkOut: '2024-01-15',
    status: 'checked-out',
    totalAmount: 675,
  },
  {
    id: '4',
    guestName: 'Emily Davis',
    roomNumber: '108',
    checkIn: '2024-01-16',
    checkOut: '2024-01-19',
    status: 'confirmed',
    totalAmount: 420,
  },
  {
    id: '5',
    guestName: 'David Wilson',
    roomNumber: '401',
    checkIn: '2024-01-12',
    checkOut: '2024-01-14',
    status: 'cancelled',
    totalAmount: 280,
  },
];

export default function ReservationsPage() {
  const { openModal } = useModal();
  const [reservations, setReservations] = useState<Reservation[]>(mockReservations);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredReservations = reservations.filter(
    (reservation) =>
      reservation.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.roomNumber.includes(searchQuery)
  );

  const handleCheckIn = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'checked-in' as const } : r))
    );
    toast({
      title: 'Guest checked in',
      description: 'The guest has been successfully checked in.',
    });
  };

  const handleCheckOut = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'checked-out' as const } : r))
    );
    toast({
      title: 'Guest checked out',
      description: 'The guest has been successfully checked out.',
    });
  };

  const handleDelete = () => {
    if (deleteId) {
      setReservations((prev) => prev.filter((r) => r.id !== deleteId));
      toast({
        title: 'Reservation deleted',
        description: 'The reservation has been successfully deleted.',
      });
      setDeleteId(null);
    }
  };

  const getStatusBadge = (status: Reservation['status']) => {
    const variants = {
      confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'checked-in': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'checked-out': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };

    return (
      <Badge className={variants[status]} variant="secondary">
        {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
      </Badge>
    );
  };

  const stats = [
    { label: 'Total Reservations', value: reservations.length, color: 'text-blue-600' },
    {
      label: 'Checked In',
      value: reservations.filter((r) => r.status === 'checked-in').length,
      color: 'text-green-600',
    },
    {
      label: 'Confirmed',
      value: reservations.filter((r) => r.status === 'confirmed').length,
      color: 'text-orange-600',
    },
    {
      label: 'Revenue',
      value: `$${reservations.reduce((sum, r) => sum + r.totalAmount, 0)}`,
      color: 'text-emerald-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reservations</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your hotel reservations and bookings
          </p>
        </div>
        <Button
          onClick={() => openModal('addReservation')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Reservation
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
            <CardTitle>All Reservations</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by guest or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Guest Name</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Check-in</TableHead>
                  <TableHead>Check-out</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReservations.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell className="font-medium">{reservation.guestName}</TableCell>
                    <TableCell>{reservation.roomNumber}</TableCell>
                    <TableCell>{reservation.checkIn}</TableCell>
                    <TableCell>{reservation.checkOut}</TableCell>
                    <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                    <TableCell>${reservation.totalAmount}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          {reservation.status === 'confirmed' && (
                            <DropdownMenuItem onClick={() => handleCheckIn(reservation.id)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Check In
                            </DropdownMenuItem>
                          )}
                          {reservation.status === 'checked-in' && (
                            <DropdownMenuItem onClick={() => handleCheckOut(reservation.id)}>
                              <XCircle className="mr-2 h-4 w-4" />
                              Check Out
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() => setDeleteId(reservation.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the reservation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
