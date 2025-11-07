import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';

const mockCancellationPolicies = [
  { id: 'CAN-001', name: 'Flexible', daysBeforeCheckIn: 1, refundPercentage: 100, description: 'Free cancellation up to 1 day before' },
  { id: 'CAN-002', name: 'Moderate', daysBeforeCheckIn: 7, refundPercentage: 75, description: '75% refund if cancelled 7 days before' },
  { id: 'CAN-003', name: 'Strict', daysBeforeCheckIn: 14, refundPercentage: 50, description: '50% refund if cancelled 14 days before' },
  { id: 'CAN-004', name: 'Non-Refundable', daysBeforeCheckIn: 0, refundPercentage: 0, description: 'No refund for cancellations' },
];

export default function CancellationPoliciesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPolicies = mockCancellationPolicies.filter(cp =>
    cp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cp.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Policies', value: mockCancellationPolicies.length, color: 'text-blue-600' },
    { label: 'Avg Refund %', value: `${Math.round(mockCancellationPolicies.reduce((sum, cp) => sum + cp.refundPercentage, 0) / mockCancellationPolicies.length)}%`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Cancellation Policies</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage cancellation and refund policies
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Policy
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <CardTitle>All Cancellation Policies</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search policies..."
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
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Policy Name</TableHead>
                  <TableHead>Days Before Check-in</TableHead>
                  <TableHead>Refund %</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPolicies.map((policy) => (
                  <TableRow key={policy.id}>
                    <TableCell className="font-medium">{policy.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{policy.name}</Badge>
                    </TableCell>
                    <TableCell>{policy.daysBeforeCheckIn} days</TableCell>
                    <TableCell className="text-emerald-600 font-semibold">{policy.refundPercentage}%</TableCell>
                    <TableCell className="text-sm text-gray-600 dark:text-gray-400">{policy.description}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-600" />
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

