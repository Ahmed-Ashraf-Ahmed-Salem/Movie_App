package com.movieapp.movie.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchResponseDTO {
    @JsonProperty("Search")
    private List<MovieSearchResultDTO> search;
    
    @JsonProperty("totalResults")
    private String totalResults;
    
    @JsonProperty("Response")
    private String response;
    
    @JsonProperty("Error")
    private String error;
}

@Data
@NoArgsConstructor
@AllArgsConstructor
class MovieSearchResultDTO {
    @JsonProperty("Title")
    private String title;
    
    @JsonProperty("Year")
    private String year;
    
    @JsonProperty("imdbID")
    private String imdbId;
    
    @JsonProperty("Type")
    private String type;
    
    @JsonProperty("Poster")
    private String poster;
}