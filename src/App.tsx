import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ModalProvider } from "./contexts/ModalContext";
import { Toaster } from "./components/ui/toaster";
import ModalManager from "./components/modals/ModalManager";
import LoginPage from "./components/LoginPage";
import DashboardLayout from "./components/DashboardLayout";
import ReservationsPage from "./components/ReservationsPage";
import RoomsPage from "./components/RoomsPage";
import GuestsPage from "./components/GuestsPage";
import InvoicingPage from "./components/InvoicingPage";
import SettingsPage from "./components/SettingsPage";
import RoomStatusPage from "./components/RoomStatusPage";
import ChannelsPage from "./components/ChannelsPage";
import PricingPage from "./components/PricingPage";
import ServicesPage from "./components/ServicesPage";
import EventsPage from "./components/EventsPage";
import TaxPage from "./components/TaxPage";
import VATRegistryPage from "./components/VATRegistryPage";
import PoliciesPage from "./components/PoliciesPage";
import CurrencyPage from "./components/CurrencyPage";
import BookingEngine from "./components/BookingEngine";
import InquiriesPage from "./components/InquiriesPage";
import ReservationHistory from "./components/ReservationHistory";
import ReserveRoomPage from "./components/ReserveRoomPage";
import ProformaPage from "./components/ProformaPage";
import ReceiptsPage from "./components/ReceiptsPage";
import RefundsPage from "./components/RefundsPage";
import CreditNotesPage from "./components/CreditNotesPage";
import AdditionalBillingPage from "./components/AdditionalBillingPage";
import RoomTypesPage from "./components/RoomTypesPage";
import AmenitiesPage from "./components/AmenitiesPage";
import ChannelPricingPage from "./components/ChannelPricingPage";
import HallBookingPage from "./components/HallBookingPage";
import EventPackagesPage from "./components/EventPackagesPage";
import ChildPoliciesPage from "./components/ChildPoliciesPage";
import CancellationPoliciesPage from "./components/CancellationPoliciesPage";
import RoomOverviewPage from "./components/RoomOverviewPage";
import AddRoomPage from "./components/AddRoomPage";
import EditRoomPage from "./components/EditRoomPage";
import RoomDetailsPage from "./components/RoomDetailsPage";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard/reservations" replace /> : <LoginPage />}
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard/reservations" replace />} />
        
        {/* Reservations Routes */}
        <Route path="reservations" element={<ReservationsPage />} />
        <Route path="reservations/reserve" element={<BookingEngine />} />
        <Route path="reservations/inquiries" element={<InquiriesPage />} />
        <Route path="reservations/history" element={<ReservationHistory />} />
        
        {/* Guests */}
        <Route path="guests" element={<GuestsPage />} />
        
        {/* Invoicing Routes */}
        <Route path="invoicing" element={<InvoicingPage />} />
        <Route path="invoicing/proforma" element={<ProformaPage />} />
        <Route path="invoicing/receipts" element={<ReceiptsPage />} />
        <Route path="invoicing/refunds" element={<RefundsPage />} />
        <Route path="invoicing/credit-notes" element={<CreditNotesPage />} />
        <Route path="invoicing/additional" element={<AdditionalBillingPage />} />
        <Route path="invoicing/events" element={<InvoicingPage />} />
        
        {/* Rooms Routes */}
        <Route path="rooms" element={<RoomsPage />} />
        <Route path="rooms/overview" element={<RoomOverviewPage />} />
        <Route path="rooms/add" element={<AddRoomPage />} />
        <Route path="rooms/edit/:id" element={<EditRoomPage />} />
        <Route path="rooms/:id" element={<RoomDetailsPage />} />
        <Route path="rooms/view-types" element={<RoomsPage />} />
        <Route path="rooms/amenities" element={<AmenitiesPage />} />
        <Route path="rooms/areas" element={<RoomsPage />} />
        <Route path="rooms/types" element={<RoomTypesPage />} />
        <Route path="rooms/stay-types" element={<RoomsPage />} />
        
        {/* Room Status */}
        <Route path="room-status" element={<RoomStatusPage />} />
        
        {/* Channels Routes */}
        <Route path="channels" element={<ChannelsPage />} />
        <Route path="channels/types" element={<ChannelsPage />} />
        <Route path="channels/registration" element={<ChannelsPage />} />
        <Route path="channels/seasonal" element={<ChannelsPage />} />
        <Route path="channels/guides" element={<ChannelsPage />} />
        
        {/* Pricing Routes */}
        <Route path="pricing" element={<PricingPage />} />
        <Route path="pricing/channel" element={<ChannelPricingPage />} />
        <Route path="pricing/seasonal" element={<PricingPage />} />
        
        {/* Services Routes */}
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/halls" element={<HallBookingPage />} />
        <Route path="services/other" element={<ServicesPage />} />
        <Route path="services/bookings" element={<ServicesPage />} />
        <Route path="services/history" element={<ServicesPage />} />
        
        {/* Events Routes */}
        <Route path="events" element={<EventsPage />} />
        <Route path="events/create" element={<EventsPage />} />
        <Route path="events/packages" element={<EventPackagesPage />} />
        <Route path="events/bookings" element={<EventsPage />} />
        <Route path="events/history" element={<EventsPage />} />
        
        {/* Tax */}
        <Route path="tax" element={<TaxPage />} />
        
        {/* VAT Registry */}
        <Route path="vat-registry" element={<VATRegistryPage />} />
        
        {/* Policies Routes */}
        <Route path="policies" element={<PoliciesPage />} />
        <Route path="policies/child" element={<ChildPoliciesPage />} />
        <Route path="policies/cancellation" element={<CancellationPoliciesPage />} />
        
        {/* Currency */}
        <Route path="currency" element={<CurrencyPage />} />
        
        {/* Settings */}
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ModalProvider>
          <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
            <AppRoutes />
            <ModalManager />
            <Toaster />
          </Suspense>
        </ModalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;