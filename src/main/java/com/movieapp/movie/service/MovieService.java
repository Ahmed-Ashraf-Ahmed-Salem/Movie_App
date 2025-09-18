// package com.movieapp.movie.service;


// import com.movieapp.movie.dto.MovieDTO;
// import com.movieapp.movie.entity.Movie;
// import com.movieapp.movie.repository.MovieRepository;
// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class MovieService {
    
//     private final MovieRepository movieRepository;
    
//     public MovieService(MovieRepository movieRepository) {
//         this.movieRepository = movieRepository;
//     }
    
//     public Movie addMovie(MovieDTO movieDTO) {
//         // Check if movie already exists
//         if (movieRepository.existsByImdbId(movieDTO.getImdbId())) {
//             throw new RuntimeException("Movie already exists in database");
//         }
        
//         Movie movie = convertToEntity(movieDTO);
//         return movieRepository.save(movie);
//     }
    
//     public void removeMovie(Long id) {
//         movieRepository.deleteById(id);
//     }
    
//     public List<Movie> getAllMovies() {
//         return movieRepository.findAll();
//     }
    
//     public Page<Movie> getMovies(Pageable pageable) {
//         return movieRepository.findAll(pageable);
//     }
    
//     public Page<Movie> searchMovies(String title, Pageable pageable) {
//         return movieRepository.findByTitleContainingIgnoreCase(title, pageable);
//     }
    
//     public Optional<Movie> getMovieById(Long id) {
//         return movieRepository.findById(id);
//     }
    
//     public Optional<Movie> getMovieByImdbId(String imdbId) {
//         return movieRepository.findByImdbId(imdbId);
//     }
    
//     private Movie convertToEntity(MovieDTO movieDTO) {
//         Movie movie = new Movie();
//         movie.setImdbId(movieDTO.getImdbId());
//         movie.setTitle(movieDTO.getTitle());
//         movie.setYear(movieDTO.getYear());
//         movie.setType(movieDTO.getType());
//         movie.setPosterUrl(movieDTO.getPosterUrl());
//         return movie;
//     }
// }


package com.movieapp.movie.service;

import com.movieapp.movie.dto.MovieDTO;
import com.movieapp.movie.entity.Movie;
import com.movieapp.movie.repository.MovieRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Optional;

@Service
public class MovieService {
    private static final Logger logger = LoggerFactory.getLogger(MovieService.class);
    
    private final MovieRepository movieRepository;
    
    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }
    
    public Movie addMovie(MovieDTO movieDTO) {
        logger.info("Attempting to add movie: {}", movieDTO.getImdbId());
        
        // Check if movie already exists
        if (movieRepository.existsByImdbId(movieDTO.getImdbId())) {
            logger.warn("Movie already exists in database: {}", movieDTO.getImdbId());
            throw new RuntimeException("Movie already exists in database");
        }
        
        try {
            Movie movie = convertToEntity(movieDTO);
            Movie savedMovie = movieRepository.save(movie);
            logger.info("Movie saved successfully with ID: {}", savedMovie.getId());
            return savedMovie;
        } catch (Exception e) {
            logger.error("Error saving movie to database: {}", e.getMessage());
            throw new RuntimeException("Error saving movie to database: " + e.getMessage());
        }
    }
    
    public void removeMovie(Long id) {
        logger.info("Attempting to remove movie with ID: {}", id);
        
        try {
            movieRepository.deleteById(id);
            logger.info("Movie removed successfully");
        } catch (Exception e) {
            logger.error("Error removing movie: {}", e.getMessage());
            throw new RuntimeException("Error removing movie: " + e.getMessage());
        }
    }
    
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }
    
    public Page<Movie> getMovies(Pageable pageable) {
        return movieRepository.findAll(pageable);
    }
    
    public Page<Movie> searchMovies(String title, Pageable pageable) {
        return movieRepository.findByTitleContainingIgnoreCase(title, pageable);
    }
    
    public Optional<Movie> getMovieById(Long id) {
        return movieRepository.findById(id);
    }
    
    public Optional<Movie> getMovieByImdbId(String imdbId) {
        return movieRepository.findByImdbId(imdbId);
    }
    
    private Movie convertToEntity(MovieDTO movieDTO) {
        Movie movie = new Movie();
        movie.setImdbId(movieDTO.getImdbId());
        movie.setTitle(movieDTO.getTitle());
        movie.setYear(movieDTO.getYear());
        movie.setType(movieDTO.getType());
        movie.setPosterUrl(movieDTO.getPosterUrl());
        return movie;
    }
}