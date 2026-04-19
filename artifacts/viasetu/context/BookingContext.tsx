import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

export interface PackageDetails {
  weight: string;
  length: string;
  width: string;
  height: string;
  description: string;
  fragile: boolean;
}

export interface AddressDetails {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CourierOption {
  id: string;
  name: string;
  logo: string;
  price: number;
  eta: string;
  rating: number;
  recommended: boolean;
  features: string[];
}

export interface Booking {
  id: string;
  pickupPincode: string;
  deliveryPincode: string;
  packageDetails: PackageDetails;
  senderAddress: AddressDetails;
  receiverAddress: AddressDetails;
  selectedCourier: CourierOption | null;
  status: "pending" | "booked" | "picked_up" | "in_transit" | "delivered" | "cancelled";
  awb?: string;
  paymentId?: string;
  totalAmount: number;
  createdAt: string;
}

interface BookingContextType {
  currentBooking: Partial<Booking>;
  bookings: Booking[];
  isLoading: boolean;
  updateBooking: (data: Partial<Booking>) => void;
  resetBooking: () => void;
  confirmBooking: (paymentId?: string) => Promise<Booking>;
  loadBookings: () => Promise<void>;
  getBookingById: (id: string) => Booking | undefined;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const BOOKINGS_KEY = "@viasetu_bookings";

const MOCK_COURIERS: CourierOption[] = [
  {
    id: "delhivery",
    name: "Delhivery",
    logo: "D",
    price: 89,
    eta: "2-3 days",
    rating: 4.5,
    recommended: true,
    features: ["Free pickup", "Real-time tracking", "Insurance included"],
  },
  {
    id: "bluedart",
    name: "Blue Dart",
    logo: "B",
    price: 145,
    eta: "1-2 days",
    rating: 4.8,
    recommended: false,
    features: ["Express delivery", "Guaranteed ETA", "Premium handling"],
  },
  {
    id: "dtdc",
    name: "DTDC",
    logo: "D",
    price: 75,
    eta: "3-4 days",
    rating: 4.1,
    recommended: false,
    features: ["Budget-friendly", "Wide coverage", "Door pickup"],
  },
  {
    id: "shadowfax",
    name: "Shadowfax",
    logo: "S",
    price: 99,
    eta: "2-4 days",
    rating: 4.3,
    recommended: false,
    features: ["Same-day option", "Eco packaging", "Contactless delivery"],
  },
  {
    id: "ekart",
    name: "Ekart",
    logo: "E",
    price: 65,
    eta: "4-5 days",
    rating: 3.9,
    recommended: false,
    features: ["Economy option", "Cash on delivery", "Pan-India coverage"],
  },
];

export { MOCK_COURIERS };

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [currentBooking, setCurrentBooking] = useState<Partial<Booking>>({});
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const updateBooking = useCallback((data: Partial<Booking>) => {
    setCurrentBooking((prev) => ({ ...prev, ...data }));
  }, []);

  const resetBooking = useCallback(() => {
    setCurrentBooking({});
  }, []);

  const loadBookings = useCallback(async () => {
    setIsLoading(true);
    try {
      const stored = await AsyncStorage.getItem(BOOKINGS_KEY);
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (_e) {
    } finally {
      setIsLoading(false);
    }
  }, []);

  const confirmBooking = useCallback(
    async (paymentId?: string): Promise<Booking> => {
      const awb =
        "VS" +
        Date.now().toString().slice(-8) +
        Math.random().toString(36).substring(2, 6).toUpperCase();
      const booking: Booking = {
        id:
          Date.now().toString() +
          Math.random().toString(36).substring(2, 9),
        pickupPincode: currentBooking.pickupPincode ?? "",
        deliveryPincode: currentBooking.deliveryPincode ?? "",
        packageDetails: currentBooking.packageDetails ?? {
          weight: "0",
          length: "0",
          width: "0",
          height: "0",
          description: "",
          fragile: false,
        },
        senderAddress: currentBooking.senderAddress ?? {
          name: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
        },
        receiverAddress: currentBooking.receiverAddress ?? {
          name: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
        },
        selectedCourier: currentBooking.selectedCourier ?? null,
        status: "booked",
        awb,
        paymentId,
        totalAmount: currentBooking.selectedCourier?.price ?? 0,
        createdAt: new Date().toISOString(),
      };

      const updated = [booking, ...bookings];
      await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
      setBookings(updated);
      return booking;
    },
    [currentBooking, bookings]
  );

  const getBookingById = useCallback(
    (id: string) => bookings.find((b) => b.id === id),
    [bookings]
  );

  return (
    <BookingContext.Provider
      value={{
        currentBooking,
        bookings,
        isLoading,
        updateBooking,
        resetBooking,
        confirmBooking,
        loadBookings,
        getBookingById,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
