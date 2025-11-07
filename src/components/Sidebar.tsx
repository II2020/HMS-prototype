import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useModal } from '@/contexts/ModalContext';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Hotel,
  Calendar,
  Bed,
  Users,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  DoorOpen,
  Radio,
  DollarSign,
  Sparkles,
  PartyPopper,
  Receipt,
  BookOpen,
  Shield,
  Coins,
  Plus,
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { 
    icon: Calendar, 
    label: 'Reservations', 
    path: '/dashboard/reservations',
    subItems: [
      { label: 'Overview', path: '/dashboard/reservations' },
      { label: 'Reserve Room', path: '/dashboard/reservations/reserve' },
      { label: 'Inquiries', path: '/dashboard/reservations/inquiries' },
      { label: 'History', path: '/dashboard/reservations/history' },
    ]
  },
  { icon: Users, label: 'Guests', path: '/dashboard/guests' },
  { 
    icon: FileText, 
    label: 'Invoicing', 
    path: '/dashboard/invoicing',
    subItems: [
      { label: 'Proforma', path: '/dashboard/invoicing/proforma' },
      { label: 'Receipts', path: '/dashboard/invoicing/receipts' },
      { label: 'Refunds', path: '/dashboard/invoicing/refunds' },
      { label: 'Credit Notes', path: '/dashboard/invoicing/credit-notes' },
      { label: 'Additional Billing', path: '/dashboard/invoicing/additional' },
      { label: 'Event Invoices', path: '/dashboard/invoicing/events' },
    ]
  },
  {
    icon: Bed,
    label: 'Rooms',
    path: '/dashboard/rooms',
    subItems: [
      { label: 'Overview (Calendar)', path: '/dashboard/rooms/overview' },
      { label: 'All Rooms', path: '/dashboard/rooms' },
      // { label: 'Add Room', path: '/dashboard/rooms/add' },
      { label: 'View Types', path: '/dashboard/rooms/view-types' },
      { label: 'Amenities', path: '/dashboard/rooms/amenities' },
      { label: 'Room Areas', path: '/dashboard/rooms/areas' },
      { label: 'Room Types', path: '/dashboard/rooms/types' },
      { label: 'Stay Types', path: '/dashboard/rooms/stay-types' },
    ]
  },
  { icon: DoorOpen, label: 'Room Status', path: '/dashboard/room-status' },
  { 
    icon: Radio, 
    label: 'Channels', 
    path: '/dashboard/channels',
    subItems: [
      { label: 'Reservation Types', path: '/dashboard/channels/types' },
      { label: 'Registration', path: '/dashboard/channels/registration' },
      { label: 'Seasonal', path: '/dashboard/channels/seasonal' },
      { label: 'Guides & Drivers', path: '/dashboard/channels/guides' },
    ]
  },
  { 
    icon: DollarSign, 
    label: 'Pricing', 
    path: '/dashboard/pricing',
    subItems: [
      { label: 'Channel Pricing', path: '/dashboard/pricing/channel' },
      { label: 'Seasonal Pricing', path: '/dashboard/pricing/seasonal' },
    ]
  },
  { 
    icon: Sparkles, 
    label: 'Additional Services', 
    path: '/dashboard/services',
    subItems: [
      { label: 'Hall Booking', path: '/dashboard/services/halls' },
      { label: 'Other Services', path: '/dashboard/services/other' },
      { label: 'Bookings', path: '/dashboard/services/bookings' },
      { label: 'History', path: '/dashboard/services/history' },
    ]
  },
  { 
    icon: PartyPopper, 
    label: 'Events', 
    path: '/dashboard/events',
    subItems: [
      { label: 'Create Event', path: '/dashboard/events/create' },
      { label: 'Event Packages', path: '/dashboard/events/packages' },
      { label: 'Bookings', path: '/dashboard/events/bookings' },
      { label: 'History', path: '/dashboard/events/history' },
    ]
  },
  { icon: Receipt, label: 'Tax', path: '/dashboard/tax' },
  // { icon: BookOpen, label: 'VAT Registry', path: '/dashboard/vat-registry' },
  { 
    icon: Shield, 
    label: 'Policies', 
    path: '/dashboard/policies',
    subItems: [
      { label: 'Child Policies', path: '/dashboard/policies/child' },
      { label: 'Cancellation', path: '/dashboard/policies/cancellation' },
    ]
  },
  { icon: Coins, label: 'Currency Rates', path: '/dashboard/currency' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
];

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const { openModal } = useModal();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setOpenMenus(prev => 
      prev.includes(label) ? prev.filter(item => item !== label) : [...prev, label]
    );
  };

  const isPathActive = (path: string, subItems?: any[]) => {
    if (subItems) {
      return subItems.some(sub => location.pathname === sub.path);
    }
    return location.pathname === path;
  };

  return (
    <div
      className={cn(
        'relative h-full bg-gradient-to-b from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 text-white transition-all duration-300 ease-in-out border-r border-gray-700',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <Hotel className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Hotel Manager</h1>
              <p className="text-xs text-gray-400">Management System</p>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mx-auto">
            <Hotel className="w-6 h-6" />
          </div>
        )}
      </div>

      <Button
        onClick={onToggle}
        size="icon"
        variant="ghost"
        className="absolute -right-3 top-20 z-10 h-6 w-6 rounded-full bg-gray-800 border border-gray-600 hover:bg-gray-700 shadow-lg"
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </Button>

      <ScrollArea className="flex-1 py-6 h-[calc(100vh-100px)]">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = isPathActive(item.path, item.subItems);
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isOpen = openMenus.includes(item.label);

            if (hasSubItems && !isCollapsed) {
              return (
                <Collapsible key={item.path} open={isOpen} onOpenChange={() => toggleMenu(item.label)}>
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        'w-full justify-between transition-all duration-200 px-4',
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700'
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                      )}
                    >
                      <div className="flex items-center">
                        <Icon className="h-5 w-5 mr-3" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 mt-1">
                    {item.subItems?.map((subItem) => (
                      <Link key={subItem.path} to={subItem.path}>
                        <Button
                          variant="ghost"
                          className={cn(
                            'w-full justify-start pl-12 transition-all duration-200',
                            location.pathname === subItem.path
                              ? 'bg-emerald-700/50 text-white'
                              : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                          )}
                        >
                          <span className="text-sm">{subItem.label}</span>
                        </Button>
                      </Link>
                    ))}
                   
                  </CollapsibleContent>
                </Collapsible>
              );
            }

            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start transition-all duration-200',
                    isCollapsed ? 'px-3' : 'px-4',
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  )}
                >
                  <Icon className={cn('h-5 w-5', !isCollapsed && 'mr-3')} />
                  {!isCollapsed && <span className="font-medium">{item.label}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
    </div>
  );
}