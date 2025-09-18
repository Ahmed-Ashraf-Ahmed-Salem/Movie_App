package com.movieapp.movie.repository;

import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.entity.Rating;
import com.movieapp.movie.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
    Optional<Rating> findByUserAndMovie(User user, Movie movie);
}