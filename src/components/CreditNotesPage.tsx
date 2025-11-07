import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Download, Eye } from 'lucide-react';

const mockCreditNotes = [
  { id: 'CN-001', guest: 'John Smith', amount: 75, date: '2024-01-15', status: 'Issued', reason: 'Adjustment' },
  { id: 'CN-002', guest: 'Sarah Johnson', amount: 120, date: '2024-01-14', status: 'Applied', reason: 'Discount' },
  { id: 'CN-003', guest: 'Michael Brown', amount: 50, date: '2024-01-13', status: 'Issued', reason: 'Error Correction' },
  { id: 'CN-004', guest: 'Emily Davis', amount: 200, date: '2024-01-12', status: 'Applied', reason: 'Promotion' },
];

export default function CreditNotesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCreditNotes = mockCreditNotes.filter(cn =>
    cn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cn.guest.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Issued: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Applied: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Credit Notes', value: mockCreditNotes.length, color: 'text-blue-600' },
    { label: 'Issued', value: mockCreditNotes.filter(cn => cn.status === 'Issued').length, color: 'text-blue-600' },
    { label: 'Applied', value: mockCreditNotes.filter(cn => cn.status === 'Applied').length, color: 'text-green-600' },
    { label: 'Total Value', value: `$${mockCreditNotes.reduce((sum, cn) => sum + cn.amount, 0)}`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Credit Notes</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage credit notes and adjustments
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Credit Note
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
            <CardTitle>All Credit Notes</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search credit notes..."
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
                  <TableHead>Credit Note ID</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCreditNotes.map((creditNote) => (
                  <TableRow key={creditNote.id}>
                    <TableCell className="font-medium">{creditNote.id}</TableCell>
                    <TableCell>{creditNote.guest}</TableCell>
                    <TableCell>{creditNote.date}</TableCell>
                    <TableCell className="text-emerald-600 font-semibold">${creditNote.amount}</TableCell>
                    <TableCell>{creditNote.reason}</TableCell>
                    <TableCell>{getStatusBadge(creditNote.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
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

