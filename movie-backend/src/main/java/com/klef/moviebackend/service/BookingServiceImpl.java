package com.klef.moviebackend.service;

import com.klef.moviebackend.model.Booking;
import com.klef.moviebackend.model.Movie;
import com.klef.moviebackend.repository.BookingRepository;
import com.klef.moviebackend.repository.MovieRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {
    private final BookingRepository bookingRepository;
    private final MovieRepository movieRepository;

    public BookingServiceImpl(BookingRepository bookingRepository, MovieRepository movieRepository){
        this.bookingRepository=bookingRepository;
        this.movieRepository=movieRepository;
    }

    public Booking createBooking(Booking booking){
        Movie movie=movieRepository.findById(booking.getMovieId()).orElse(null);
        if(movie!=null && movie.getAvailableSeats()>=booking.getSeatsBooked()){
            movie.setAvailableSeats(movie.getAvailableSeats()-booking.getSeatsBooked());
            movieRepository.save(movie);
            return bookingRepository.save(booking);
        }
        return null;
    }

    public List<Booking> getAllBookings(){return bookingRepository.findAll();}
    public List<Booking> getBookingsByMovieId(Long movieId){return bookingRepository.findByMovieId(movieId);}
}
