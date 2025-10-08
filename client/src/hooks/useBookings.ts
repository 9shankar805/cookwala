import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { saveBooking, getUserBookings, updateBookingStatus, listenToUserBookings } from '@/lib/firebase';

export interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  chef: string;
  rating?: number;
  price: number;
  guestCount: number;
  occasion: string;
  cuisines: string[];
  address: string;
  phone: string;
  email: string;
  specialRequests?: string;
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    // Listen to real-time updates
    const unsubscribe = listenToUserBookings(user.uid, (userBookings) => {
      setBookings(userBookings);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  const addBooking = async (booking: Omit<Booking, 'id' | 'status'>) => {
    if (!user?.uid) throw new Error('User not authenticated');
    
    const bookingId = await saveBooking(user.uid, booking);
    return { ...booking, id: bookingId, status: 'Upcoming' as const };
  };

  const updateStatus = async (id: string, status: Booking['status']) => {
    if (!user?.uid) throw new Error('User not authenticated');
    
    await updateBookingStatus(user.uid, id, status);
  };

  const upcomingBookings = bookings.filter(b => b.status === 'Upcoming');
  const completedBookings = bookings.filter(b => b.status === 'Completed');

  return {
    bookings,
    upcomingBookings,
    completedBookings,
    addBooking,
    updateBookingStatus: updateStatus,
    loading
  };
}