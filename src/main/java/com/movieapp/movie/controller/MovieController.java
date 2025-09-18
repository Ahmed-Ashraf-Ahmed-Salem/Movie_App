package com.movieapp.movie.controller;

import com.movieapp.movie.dto.MovieDTO;
import com.movieapp.movie.dto.SearchResponseDTO;
import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.service.MovieService;
import com.movieapp.movie.service.OMDbService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/movies")
public class MovieController {
    
    private final MovieService movieService;
    private final OMDbService omdbService;
    
    public MovieController(MovieService movieService, OMDbService omdbService) {
        this.movieService = movieService;
        this.omdbService = omdbService;
    }
    
    @GetMapping("/search")
    public ResponseEntity<SearchResponseDTO> searchMovies(
            @RequestParam String title,
            @RequestParam(required = false) String type,
            @RequestParam(required = false, defaultValue = "1") Integer page) {
        
        SearchResponseDTO response = omdbService.searchMovies(title, type, page);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/omdb/{imdbId}")
    public ResponseEntity<MovieDTO> getMovieFromOMDb(@PathVariable String imdbId) {
        MovieDTO movie = omdbService.getMovieDetails(imdbId);
        return ResponseEntity.ok(movie);
    }
    
    @PostMapping
    public ResponseEntity<Movie> addMovie(@RequestBody MovieDTO movieDTO) {
        Movie movie = movieService.addMovie(movieDTO);
        return ResponseEntity.ok(movie);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeMovie(@PathVariable Long id) {
        movieService.removeMovie(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping
    public ResponseEntity<List<Movie>> getAllMovies() {
        List<Movie> movies = movieService.getAllMovies();
        return ResponseEntity.ok(movies);
    }
    
    @GetMapping("/paged")
    public ResponseEntity<Page<Movie>> getMoviesPaged(
            @RequestParam(required = false, defaultValue = "0") Integer page,
            @RequestParam(required = false, defaultValue = "10") Integer size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Movie> movies = movieService.getMovies(pageable);
        return ResponseEntity.ok(movies);
    }
    
    @GetMapping("/search-db")
    public ResponseEntity<Page<Movie>> searchMoviesInDb(
            @RequestParam String title,
            @RequestParam(required = false, defaultValue = "0") Integer page,
            @RequestParam(required = false, defaultValue = "10") Integer size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Movie> movies = movieService.searchMovies(title, pageable);
        return ResponseEntity.ok(movies);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable Long id) {
        Optional<Movie> movie = movieService.getMovieById(id);
        return movie.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/imdb/{imdbId}")
    public ResponseEntity<Movie> getMovieByImdbId(@PathVariable String imdbId) {
        Optional<Movie> movie = movieService.getMovieByImdbId(imdbId);
        return movie.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}