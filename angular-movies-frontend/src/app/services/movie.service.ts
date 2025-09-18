// import { Injectable } from '@angular/core';
// import { Movie } from '../models/movie.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class MovieService {
//   private movies: Movie[] = [];
//   private storageKey = 'movieApp_movies';

//   constructor() {
//     this.loadFromStorage();
//   }

//   private loadFromStorage(): void {
//     if (typeof window !== 'undefined' && window.localStorage) {
//       const storedMovies = localStorage.getItem(this.storageKey);
//       if (storedMovies) {
//         try {
//           this.movies = JSON.parse(storedMovies);
//         } catch (error) {
//           console.error('Error loading movies from storage:', error);
//           this.movies = [];
//         }
//       }
//     }
//   }

//   private saveToStorage(): void {
//     if (typeof window !== 'undefined' && window.localStorage) {
//       localStorage.setItem(this.storageKey, JSON.stringify(this.movies));
//     }
//   }

//   getMovies(): Movie[] {
//     return [...this.movies]; // Return a copy to prevent direct manipulation
//   }

//   addMovie(movie: Movie): void {
//     // Check if movie already exists
//     if (!this.movies.some(m => m.imdbID === movie.imdbID)) {
//       this.movies.push(movie);
//       this.saveToStorage();
//     }
//   }

//   removeMovie(imdbID: string): void {
//     this.movies = this.movies.filter(m => m.imdbID !== imdbID);
//     this.saveToStorage();
//   }

//   rateMovie(imdbID: string, rating: number): void {
//     const movie = this.movies.find(m => m.imdbID === imdbID);
//     if (movie) {
//       movie.userRating = rating;
//       this.saveToStorage();
//     }
//   }

//   // Optional: Clear all movies (for testing)
//   clearMovies(): void {
//     this.movies = [];
//     this.saveToStorage();
//   }
// }



// import { Injectable } from '@angular/core';
// import { HttpClient, HttpParams } from '@angular/common/http';
// import { Observable, of } from 'rxjs';
// import { catchError, map } from 'rxjs/operators';
// import { Movie } from '../models/movie.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class MovieService {
//   private apiUrl = '/api/movies';

//   constructor(private http: HttpClient) {}

//   // Get all movies from the backend
//   getMovies(): Observable<Movie[]> {
//     return this.http.get<Movie[]>(this.apiUrl).pipe(
//       catchError(error => {
//         console.error('Error fetching movies:', error);
//         return of([]);
//       })
//     );
//   }

//   // Get paginated movies from the backend
//   getMoviesPaged(page: number = 0, size: number = 10): Observable<any> {
//     const params = new HttpParams()
//       .set('page', page.toString())
//       .set('size', size.toString());
    
//     return this.http.get<any>(`${this.apiUrl}/paged`, { params }).pipe(
//       catchError(error => {
//         console.error('Error fetching paginated movies:', error);
//         return of({ content: [], totalElements: 0 });
//       })
//     );
//   }

//   // Search movies in the backend database
//   searchMoviesInDb(title: string, page: number = 0, size: number = 10): Observable<any> {
//     const params = new HttpParams()
//       .set('title', title)
//       .set('page', page.toString())
//       .set('size', size.toString());
    
//     return this.http.get<any>(`${this.apiUrl}/search-db`, { params }).pipe(
//       catchError(error => {
//         console.error('Error searching movies:', error);
//         return of({ content: [], totalElements: 0 });
//       })
//     );
//   }

//   // Get a movie by ID
//   getMovieById(id: number): Observable<Movie | null> {
//     return this.http.get<Movie>(`${this.apiUrl}/${id}`).pipe(
//       catchError(error => {
//         console.error('Error fetching movie by ID:', error);
//         return of(null);
//       })
//     );
//   }

//   // Get a movie by IMDb ID
//   getMovieByImdbId(imdbId: string): Observable<Movie | null> {
//     return this.http.get<Movie>(`${this.apiUrl}/imdb/${imdbId}`).pipe(
//       catchError(error => {
//         console.error('Error fetching movie by IMDb ID:', error);
//         return of(null);
//       })
//     );
//   }

//   // Add a movie to the backend
//   addMovie(movie: Movie): Observable<Movie | null> {
//     // Convert to the DTO format expected by the backend
//     const movieDto = {
//       imdbId: movie.imdbId,
//       title: movie.title,
//       year: movie.year,
//       type: movie.type,
//       posterUrl: movie.posterUrl
//     };

//     return this.http.post<Movie>(this.apiUrl, movieDto).pipe(
//       catchError(error => {
//         console.error('Error adding movie:', error);
//         return of(null);
//       })
//     );
//   }

//   // Remove a movie from the backend
//   removeMovie(id: number): Observable<boolean> {
//     return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
//       map(() => true),
//       catchError(error => {
//         console.error('Error removing movie:', error);
//         return of(false);
//       })
//     );
//   }

//   // Rate a movie (if you have rating functionality)
//   rateMovie(movieId: number, rating: number): Observable<boolean> {
//     // Assuming you have a ratings endpoint
//     return this.http.post<void>(`/api/ratings`, { movieId, rating }).pipe(
//       map(() => true),
//       catchError(error => {
//         console.error('Error rating movie:', error);
//         return of(false);
//       })
//     );
//   }

//   // Search movies using OMDB API
//   searchMovies(title: string, type?: string, page: number = 1): Observable<any> {
//     let params = new HttpParams()
//       .set('title', title)
//       .set('page', page.toString());
    
//     if (type) {
//       params = params.set('type', type);
//     }
    
//     return this.http.get<any>(`${this.apiUrl}/search`, { params }).pipe(
//       catchError(error => {
//         console.error('Error searching OMDB:', error);
//         return of({ Search: [], totalResults: 0 });
//       })
//     );
//   }

//   // Get movie details from OMDB API
//   getMovieDetails(imdbId: string): Observable<any> {
//     return this.http.get<any>(`${this.apiUrl}/omdb/${imdbId}`).pipe(
//       catchError(error => {
//         console.error('Error fetching movie details:', error);
//         return of(null);
//       })
//     );
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = 'http://localhost:3000/api/movies'; // Adjust based on your backend API

  constructor(private http: HttpClient) {}

  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl);
  }

  getMovie(id: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }

  getMovieByImdbId(imdbId: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/imdb/${imdbId}`);
  }
}