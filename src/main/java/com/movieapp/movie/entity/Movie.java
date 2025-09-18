package com.movieapp.movie.entity;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import jakarta.persistence.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "movies")
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "imdb_id", unique = true, nullable = false, length = 20)
    private String imdbId;
    
    @Column(nullable = false, length = 255)
    private String title;
    
    @Column(length = 10)
    private String year;
    
    @Column(length = 20)
    private String type;
    
    @Column(name = "poster_url", columnDefinition = "TEXT")
    private String posterUrl;
}