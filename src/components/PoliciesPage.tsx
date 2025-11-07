import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, Baby, XCircle } from 'lucide-react';

const mockChildPolicies = [
  { id: '1', ageRange: '0-2 years', policy: 'Free of charge', bedding: 'Crib provided', meals: 'Not included' },
  { id: '2', ageRange: '3-6 years', policy: '50% discount', bedding: 'Extra bed', meals: 'Breakfast included' },
  { id: '3', ageRange: '7-12 years', policy: '25% discount', bedding: 'Extra bed', meals: 'All meals included' },
  { id: '4', ageRange: '13+ years', policy: 'Full price', bedding: 'Standard bed', meals: 'All meals included' },
];

const mockCancellationPolicies = [
  { id: '1', period: '30+ days before', refund: '100%', fee: '$0' },
  { id: '2', period: '15-29 days before', refund: '75%', fee: '$50' },
  { id: '3', period: '7-14 days before', refund: '50%', fee: '$100' },
  { id: '4', period: '0-6 days before', refund: '0%', fee: 'Full amount' },
];

export default function PoliciesPage() {
  const { openModal } = useModal();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Policies</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage child and cancellation policies
          </p>
        </div>
        <Button
          onClick={() => openModal('addPolicy')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Policy
        </Button>
      </div>

      <Tabs defaultValue="child" className="space-y-4">
        <TabsList>
          <TabsTrigger value="child">Child Policies</TabsTrigger>
          <TabsTrigger value="cancellation">Cancellation Policies</TabsTrigger>
        </TabsList>

        <TabsContent value="child" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Baby className="h-5 w-5 mr-2" />
                  Child Policy Configuration
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Policy
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Age Range</TableHead>
                      <TableHead>Policy</TableHead>
                      <TableHead>Bedding</TableHead>
                      <TableHead>Meals</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockChildPolicies.map((policy) => (
                      <TableRow key={policy.id}>
                        <TableCell className="font-medium">{policy.ageRange}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {policy.policy}
                          </span>
                        </TableCell>
                        <TableCell>{policy.bedding}</TableCell>
                        <TableCell>{policy.meals}</TableCell>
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
              <CardTitle>Additional Child Policy Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="max-children">Maximum Children per Room</Label>
                <Input id="max-children" type="number" defaultValue="2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="child-notes">Additional Notes</Label>
                <Textarea 
                  id="child-notes" 
                  placeholder="Enter any additional information about child policies..."
                  defaultValue="Children are welcome at our hotel. Please inform us in advance if you're traveling with children so we can prepare appropriate accommodations."
                  rows={4}
                />
              </div>
              <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cancellation" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <XCircle className="h-5 w-5 mr-2" />
                  Cancellation Policy Configuration
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Policy
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cancellation Period</TableHead>
                      <TableHead>Refund Amount</TableHead>
                      <TableHead>Cancellation Fee</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCancellationPolicies.map((policy) => (
                      <TableRow key={policy.id}>
                        <TableCell className="font-medium">{policy.period}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            policy.refund === '100%' ? 'bg-green-100 text-green-800' :
                            policy.refund === '0%' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {policy.refund}
                          </span>
                        </TableCell>
                        <TableCell className="font-medium">{policy.fee}</TableCell>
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
              <CardTitle>Cancellation Policy Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cancellation-terms">Policy Terms & Conditions</Label>
                <Textarea 
                  id="cancellation-terms" 
                  placeholder="Enter cancellation policy terms..."
                  defaultValue="All cancellations must be made in writing via email or through our booking system. Refunds will be processed within 7-10 business days. No-shows will be charged the full amount. Special rates and packages may have different cancellation policies."
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exceptions">Exceptions & Special Cases</Label>
                <Textarea 
                  id="exceptions" 
                  placeholder="Enter any exceptions to the cancellation policy..."
                  defaultValue="Force majeure events, medical emergencies with documentation, and government travel restrictions may be eligible for full refunds regardless of cancellation period."
                  rows={4}
                />
              </div>
              <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}