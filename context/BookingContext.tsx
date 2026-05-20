import { createContext, useContext, useMemo, useState } from "react";

type BookingActivity = {
  id: string;
  title: string;
  price: number;
};

type BookingState = {
  activity: BookingActivity | null;
  location: string;
  dateTime: string;
  duration: string;
  budget: number;
};

type BookingContextValue = {
  booking: BookingState;
  setActivity: (activity: BookingActivity) => void;
  setLocation: (location: string) => void;
  setDateTime: (dateTime: string) => void;
  setDuration: (duration: string) => void;
  setBudget: (budget: number) => void;
  increaseBudget: (amount?: number) => void;
  estimatedTotal: number;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const initialBooking: BookingState = {
  activity: null,
  location: "Elegir lugar",
  dateTime: "Hoy · 20:00",
  duration: "2 horas",
  budget: 250,
};

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initialBooking);

  function setActivity(activity: BookingActivity) {
    setBooking((current) => ({
      ...current,
      activity,
      budget: activity.price,
    }));
  }

  function setLocation(location: string) {
    setBooking((current) => ({
      ...current,
      location,
    }));
  }

  function setDateTime(dateTime: string) {
    setBooking((current) => ({
      ...current,
      dateTime,
    }));
  }

  function setDuration(duration: string) {
    setBooking((current) => ({
      ...current,
      duration,
    }));
  }

  function setBudget(budget: number) {
    setBooking((current) => ({
      ...current,
      budget,
    }));
  }

  function increaseBudget(amount = 20) {
    setBooking((current) => ({
      ...current,
      budget: current.budget + amount,
    }));
  }

  const estimatedTotal = useMemo(() => {
    const base = Math.round(booking.budget * 0.32);
    return base; // ya no sumamos taxi
  }, [booking.budget]);

  return (
    <BookingContext.Provider
      value={{
        booking,
        setActivity,
        setLocation,
        setDateTime,
        setDuration,
        setBudget,
        increaseBudget,
        estimatedTotal,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking debe usarse dentro de BookingProvider");
  }
  return context;
}