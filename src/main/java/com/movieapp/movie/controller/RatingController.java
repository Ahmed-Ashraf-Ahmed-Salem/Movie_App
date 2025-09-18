package com.movieapp.movie.controller;

import com.movieapp.movie.dto.RatingDTO;
import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.entity.Rating;
import com.movieapp.movie.entity.User;
import com.movieapp.movie.service.MovieService;
import com.movieapp.movie.service.RatingService;
import com.movieapp.movie.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/ratings")
public class RatingController {
    
    private final RatingService ratingService;
    private final UserService userService;
    private final MovieService movieService;
    
    public RatingController(RatingService ratingService, UserService userService, MovieService movieService) {
        this.ratingService = ratingService;
        this.userService = userService;
        this.movieService = movieService;
    }
    
    @PostMapping
    public ResponseEntity<Rating> rateMovie(
            Authentication authentication,
            @RequestBody RatingDTO ratingDTO) {
        
        String username = authentication.getName();
        Optional<User> user = userService.findByUsername(username);
        Optional<Movie> movie = movieService.getMovieById(ratingDTO.getMovieId());
        
        if (user.isPresent() && movie.isPresent()) {
            Rating rating = ratingService.rateMovie(user.get(), movie.get(), ratingDTO.getRating());
            return ResponseEntity.ok(rating);
        }
        
        return ResponseEntity.badRequest().build();
    }
    
    @GetMapping("/movie/{movieId}")
    public ResponseEntity<Integer> getUserRatingForMovie(
            Authentication authentication,
            @PathVariable Long movieId) {
        
        String username = authentication.getName();
        Optional<User> user = userService.findByUsername(username);
        Optional<Movie> movie = movieService.getMovieById(movieId);
        
        if (user.isPresent() && movie.isPresent()) {
            Optional<Integer> rating = ratingService.getUserRatingForMovie(user.get(), movie.get());
            return rating.map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        
        return ResponseEntity.notFound().build();
    }
}