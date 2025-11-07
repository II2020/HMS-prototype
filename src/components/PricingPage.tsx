import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Edit, TrendingUp, Calendar } from 'lucide-react';

const mockChannelPricing = [
  { id: '1', channel: 'Booking.com', roomType: 'Deluxe', basePrice: 150, markup: 10, finalPrice: 165 },
  { id: '2', channel: 'Expedia', roomType: 'Deluxe', basePrice: 150, markup: 15, finalPrice: 172.5 },
  { id: '3', channel: 'Direct Website', roomType: 'Deluxe', basePrice: 150, markup: 0, finalPrice: 150 },
  { id: '4', channel: 'Booking.com', roomType: 'Suite', basePrice: 300, markup: 10, finalPrice: 330 },
  { id: '5', channel: 'Expedia', roomType: 'Suite', basePrice: 300, markup: 15, finalPrice: 345 },
];

const mockSeasonalPricing = [
  { id: '1', season: 'High Season', period: 'Dec - Feb', roomType: 'Deluxe', basePrice: 150, adjustment: 50, finalPrice: 200 },
  { id: '2', season: 'High Season', period: 'Dec - Feb', roomType: 'Suite', basePrice: 300, adjustment: 100, finalPrice: 400 },
  { id: '3', season: 'Low Season', period: 'Jun - Aug', roomType: 'Deluxe', basePrice: 150, adjustment: -30, finalPrice: 120 },
  { id: '4', season: 'Mid Season', period: 'Mar - May', roomType: 'Deluxe', basePrice: 150, adjustment: 0, finalPrice: 150 },
];

export default function PricingPage() {
  const { openModal } = useModal();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pricing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage channel-based and seasonal pricing
          </p>
        </div>
        <Button
          onClick={() => openModal('addPricing')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Pricing Rule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Room Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">$165</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              High Season Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$200</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Low Season Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">$120</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Active Seasons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">3</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="channel" className="space-y-4">
            <TabsList>
              <TabsTrigger value="channel">Channel Pricing</TabsTrigger>
              <TabsTrigger value="seasonal">Seasonal Pricing</TabsTrigger>
            </TabsList>
            
            <TabsContent value="channel">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Channel</TableHead>
                      <TableHead>Room Type</TableHead>
                      <TableHead>Base Price</TableHead>
                      <TableHead>Markup</TableHead>
                      <TableHead>Final Price</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockChannelPricing.map((pricing) => (
                      <TableRow key={pricing.id}>
                        <TableCell className="font-medium">{pricing.channel}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{pricing.roomType}</Badge>
                        </TableCell>
                        <TableCell>${pricing.basePrice}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={pricing.markup > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {pricing.markup > 0 ? '+' : ''}{pricing.markup}%
                          </Badge>
                        </TableCell>
                        <TableCell className="font-bold text-emerald-600">${pricing.finalPrice}</TableCell>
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
            </TabsContent>

            <TabsContent value="seasonal">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Season</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Room Type</TableHead>
                      <TableHead>Base Price</TableHead>
                      <TableHead>Adjustment</TableHead>
                      <TableHead>Final Price</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockSeasonalPricing.map((pricing) => (
                      <TableRow key={pricing.id}>
                        <TableCell className="font-medium">{pricing.season}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{pricing.period}</Badge>
                        </TableCell>
                        <TableCell>{pricing.roomType}</TableCell>
                        <TableCell>${pricing.basePrice}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={pricing.adjustment > 0 ? 'bg-green-100 text-green-800' : pricing.adjustment < 0 ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}>
                            {pricing.adjustment > 0 ? '+' : ''}{pricing.adjustment}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-bold text-emerald-600">${pricing.finalPrice}</TableCell>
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
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}