// package com.movieapp.movie.dto;

// import lombok.Data;
// import lombok.NoArgsConstructor;

// import com.fasterxml.jackson.annotation.JsonProperty;

// import lombok.AllArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class MovieDTO {
//     @JsonProperty("imdbId")
//     private String imdbId;
    
//     @JsonProperty("Title")
//     private String title;
    
//     @JsonProperty("Year")
//     private String year;
    
//     @JsonProperty("Type")
//     private String type;
    
//     @JsonProperty("Poster")
//     private String posterUrl;
// }


package com.movieapp.movie.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MovieDTO {
    @JsonProperty("imdbID")  // OMDB uses "imdbID" not "imdbId"
    private String imdbId;
    
    @JsonProperty("Title")
    private String title;
    
    @JsonProperty("Year")
    private String year;
    
    @JsonProperty("Type")
    private String type;
    
    @JsonProperty("Poster")
    private String posterUrl;
}