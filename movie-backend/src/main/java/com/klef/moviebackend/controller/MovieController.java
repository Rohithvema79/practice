package com.klef.moviebackend.controller;

import com.klef.moviebackend.model.Movie;
import com.klef.moviebackend.service.MovieService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/movies")
public class MovieController {
    private final MovieService movieService;
    public MovieController(MovieService movieService){this.movieService=movieService;}

    @PostMapping public Movie createMovie(@RequestBody Movie movie){return movieService.createMovie(movie);}
    @GetMapping public List<Movie> getAllMovies(){return movieService.getAllMovies();}
    @GetMapping("/{id}") public Movie getMovieById(@PathVariable Long id){return movieService.getMovieById(id);}
    @PutMapping("/{id}") public Movie updateMovie(@PathVariable Long id, @RequestBody Movie movie){return movieService.updateMovie(id,movie);}
    @DeleteMapping("/{id}") public void deleteMovie(@PathVariable Long id){movieService.deleteMovie(id);}
}