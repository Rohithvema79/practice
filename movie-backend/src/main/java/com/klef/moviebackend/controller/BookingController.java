package com.klef.moviebackend.controller;

import com.klef.moviebackend.model.Booking;
import com.klef.moviebackend.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;
    public BookingController(BookingService bookingService){this.bookingService=bookingService;}

    @PostMapping public Booking createBooking(@RequestBody Booking booking){return bookingService.createBooking(booking);}
    @GetMapping public List<Booking> getAllBookings(){return bookingService.getAllBookings();}
    @GetMapping("/movie/{movieId}") public List<Booking> getBookingsByMovie(@PathVariable Long movieId){return bookingService.getBookingsByMovieId(movieId);}
}
