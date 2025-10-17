package com.klef.moviebackend.service;

import com.klef.moviebackend.model.Movie;
import com.klef.moviebackend.repository.MovieRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieServiceImpl implements MovieService {
    private final MovieRepository movieRepository;
    public MovieServiceImpl(MovieRepository movieRepository){this.movieRepository=movieRepository;}

    public Movie createMovie(Movie movie){return movieRepository.save(movie);}
    public List<Movie> getAllMovies(){return movieRepository.findAll();}
    public Movie getMovieById(Long id){return movieRepository.findById(id).orElse(null);}
    public Movie updateMovie(Long id, Movie movie){
        Movie existing=getMovieById(id);
        if(existing!=null){
            existing.setName(movie.getName());
            existing.setDescription(movie.getDescription());
            existing.setAvailableSeats(movie.getAvailableSeats());
            return movieRepository.save(existing);
        }
        return null;
    }
    public void deleteMovie(Long id){movieRepository.deleteById(id);}
}
