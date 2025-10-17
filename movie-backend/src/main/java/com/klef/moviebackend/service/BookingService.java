package com.klef.moviebackend.service;

import com.klef.moviebackend.model.Booking;
import java.util.List;

public interface BookingService {
    Booking createBooking(Booking booking);
    List<Booking> getAllBookings();
    List<Booking> getBookingsByMovieId(Long movieId);
}
