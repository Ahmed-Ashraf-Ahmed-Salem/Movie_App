// package com.movieapp.movie.service;


// import com.movieapp.movie.dto.MovieDTO;
// import com.movieapp.movie.dto.SearchResponseDTO;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import org.springframework.web.client.RestTemplate;
// import org.springframework.web.util.UriComponentsBuilder;

// @Service
// public class OMDbService {
    
//     @Value("${omdb.api.key}")
//     private String apiKey;
    
//     @Value("${omdb.api.url}")
//     private String apiUrl;
    
//     private final RestTemplate restTemplate;
    
//     public OMDbService(RestTemplate restTemplate) {
//         this.restTemplate = restTemplate;
//     }
    
//     public SearchResponseDTO searchMovies(String title, String type, Integer page) {
//         UriComponentsBuilder builder = UriComponentsBuilder.fromUriString(apiUrl)
//                 .queryParam("apikey", apiKey)
//                 .queryParam("s", title)
//                 .queryParam("type", type)
//                 .queryParam("page", page);
        
//         return restTemplate.getForObject(builder.toUriString(), SearchResponseDTO.class);
//     }
    
//     public MovieDTO getMovieDetails(String imdbId) {
//         UriComponentsBuilder builder = UriComponentsBuilder.fromUriString(apiUrl)
//                 .queryParam("apikey", apiKey)
//                 .queryParam("i", imdbId);
        
//         return restTemplate.getForObject(builder.toUriString(), MovieDTO.class);
//     }
// }


package com.movieapp.movie.service;

import com.movieapp.movie.dto.MovieDTO;
import com.movieapp.movie.dto.SearchResponseDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Map;

@Service
public class OMDbService {
    private static final Logger logger = LoggerFactory.getLogger(OMDbService.class);
    
    @Value("${omdb.api.key}")
    private String apiKey;
    
    @Value("${omdb.api.url}")
    private String apiUrl;
    
    private final RestTemplate restTemplate;
    
    public OMDbService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }
    
    public SearchResponseDTO searchMovies(String title, String type, Integer page) {
        UriComponentsBuilder builder = UriComponentsBuilder.fromUriString(apiUrl)
                .queryParam("apikey", apiKey)
                .queryParam("s", title)
                .queryParam("type", type)
                .queryParam("page", page);
        
        String url = builder.toUriString();
        logger.info("Calling OMDB API: {}", url);
        
        try {
            SearchResponseDTO response = restTemplate.getForObject(url, SearchResponseDTO.class);
            logger.info("OMDB search successful for: {}", title);
            return response;
        } catch (Exception e) {
            logger.error("Error calling OMDB API: {}", e.getMessage());
            throw new RuntimeException("Failed to search movies: " + e.getMessage());
        }
    }
    
    public MovieDTO getMovieDetails(String imdbId) {
        UriComponentsBuilder builder = UriComponentsBuilder.fromUriString(apiUrl)
                .queryParam("apikey", apiKey)
                .queryParam("i", imdbId);
        
        String url = builder.toUriString();
        logger.info("Calling OMDB API for details: {}", url);
        
        try {
            // First get the response as a Map to check for errors
            ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                Map<String, Object> responseBody = response.getBody();
                
                // Check if the API returned an error
                if ("False".equals(responseBody.get("Response"))) {
                    String error = (String) responseBody.get("Error");
                    logger.error("OMDB API error: {}", error);
                    throw new RuntimeException("OMDB API error: " + error);
                }
                
                // Convert to MovieDTO
                MovieDTO movieDTO = new MovieDTO();
                movieDTO.setImdbId((String) responseBody.get("imdbID"));
                movieDTO.setTitle((String) responseBody.get("Title"));
                movieDTO.setYear((String) responseBody.get("Year"));
                movieDTO.setType((String) responseBody.get("Type"));
                movieDTO.setPosterUrl((String) responseBody.get("Poster"));
                
                logger.info("Successfully fetched movie details: {}", movieDTO.getTitle());
                return movieDTO;
            } else {
                logger.error("Failed to fetch movie details from OMDB");
                throw new RuntimeException("Failed to fetch movie details from OMDB");
            }
        } catch (Exception e) {
            logger.error("Error calling OMDB API: {}", e.getMessage());
            throw new RuntimeException("Error calling OMDB API: " + e.getMessage());
        }
    }
}