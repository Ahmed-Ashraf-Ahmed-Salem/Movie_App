package com.movieapp.movie.service;

import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.entity.Rating;
import com.movieapp.movie.entity.User;
import com.movieapp.movie.repository.RatingRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class RatingService {
    
    private final RatingRepository ratingRepository;
    
    public RatingService(RatingRepository ratingRepository) {
        this.ratingRepository = ratingRepository;
    }
    
    public Rating rateMovie(User user, Movie movie, Integer rating) {
        Optional<Rating> existingRating = ratingRepository.findByUserAndMovie(user, movie);
        
        if (existingRating.isPresent()) {
            Rating userRating = existingRating.get();
            userRating.setRating(rating);
            return ratingRepository.save(userRating);
        } else {
            Rating userRating = new Rating();
            userRating.setUser(user);
            userRating.setMovie(movie);
            userRating.setRating(rating);
            return ratingRepository.save(userRating);
        }
    }
    
    public Optional<Integer> getUserRatingForMovie(User user, Movie movie) {
        Optional<Rating> rating = ratingRepository.findByUserAndMovie(user, movie);
        return rating.map(Rating::getRating);
    }
}