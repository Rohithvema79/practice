package com.klef.moviebackend.repository;

import com.klef.moviebackend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByMovieId(Long movieId);
}
