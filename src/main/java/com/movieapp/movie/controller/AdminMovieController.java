// package com.movieapp.movie.controller;

// import com.movieapp.movie.dto.MovieDTO;
// import com.movieapp.movie.entity.Movie;
// import com.movieapp.movie.service.MovieService;
// import com.movieapp.movie.service.OMDbService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/api/admin/movies")
// @PreAuthorize("hasRole('ADMIN')")
// public class AdminMovieController {
    
//     private final MovieService movieService;
//     private final OMDbService omdbService;
    
//     public AdminMovieController(MovieService movieService, OMDbService omdbService) {
//         this.movieService = movieService;
//         this.omdbService = omdbService;
//     }
    
//     @PostMapping("/from-omdb")
//     public ResponseEntity<Movie> addMovieFromOmdb(@RequestParam String imdbId) {
//         // Fetch movie details from OMDB
//         MovieDTO movieDTO = omdbService.getMovieDetails(imdbId);
        
//         // Add to database
//         Movie movie = movieService.addMovie(movieDTO);
//         return ResponseEntity.ok(movie);
//     }
    
//     @DeleteMapping("/{id}")
//     public ResponseEntity<Void> removeMovie(@PathVariable Long id) {
//         movieService.removeMovie(id);
//         return ResponseEntity.ok().build();
//     }
    
//     @DeleteMapping("/by-imdb/{imdbId}")
//     public ResponseEntity<Void> removeMovieByImdbId(@PathVariable String imdbId) {
//         movieService.getMovieByImdbId(imdbId).ifPresent(movie -> {
//             movieService.removeMovie(movie.getId());
//         });
//         return ResponseEntity.ok().build();
//     }
// }

package com.movieapp.movie.controller;

import com.movieapp.movie.dto.MovieDTO;
import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.service.MovieService;
import com.movieapp.movie.service.OMDbService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/admin/movies")
@PreAuthorize("hasRole('ADMIN')")
public class AdminMovieController {
    private static final Logger logger = LoggerFactory.getLogger(AdminMovieController.class);
    
    private final MovieService movieService;
    private final OMDbService omdbService;
    
    public AdminMovieController(MovieService movieService, OMDbService omdbService) {
        this.movieService = movieService;
        this.omdbService = omdbService;
    }
    
    @PostMapping("/from-omdb")
    public ResponseEntity<?> addMovieFromOmdb(@RequestParam String imdbId) {
        logger.info("Received request to add movie from OMDB: {}", imdbId);
        
        try {
            // Fetch movie details from OMDB
            MovieDTO movieDTO = omdbService.getMovieDetails(imdbId);
            logger.info("Fetched movie details: {}", movieDTO.getTitle());
            
            // Add to database
            Movie movie = movieService.addMovie(movieDTO);
            logger.info("Movie added to database with ID: {}", movie.getId());
            
            return ResponseEntity.ok(movie);
        } catch (Exception e) {
            logger.error("Error adding movie from OMDB: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error adding movie: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeMovie(@PathVariable Long id) {
        logger.info("Received request to remove movie with ID: {}", id);
        
        try {
            movieService.removeMovie(id);
            logger.info("Movie removed successfully");
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            logger.error("Error removing movie: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @DeleteMapping("/by-imdb/{imdbId}")
    public ResponseEntity<Void> removeMovieByImdbId(@PathVariable String imdbId) {
        logger.info("Received request to remove movie with IMDb ID: {}", imdbId);
        
        try {
            movieService.getMovieByImdbId(imdbId).ifPresent(movie -> {
                movieService.removeMovie(movie.getId());
                logger.info("Movie removed successfully");
            });
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            logger.error("Error removing movie: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}