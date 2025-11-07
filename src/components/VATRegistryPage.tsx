import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Plus } from 'lucide-react';

export default function VATRegistryPage() {
  const { openModal } = useModal();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">VAT Registry</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Access VAT registry portal and manage VAT records
          </p>
        </div>
        <Button
          onClick={() => openModal('addVAT')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add VAT Entry
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>VAT Registry Portal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-500">Access the VAT registry portal to manage your VAT records and compliance.</p>
          <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
            <ExternalLink className="mr-2 h-4 w-4" />
            Open VAT Portal
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
