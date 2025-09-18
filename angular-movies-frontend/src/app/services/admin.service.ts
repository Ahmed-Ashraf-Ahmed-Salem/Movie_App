// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Movie } from '../models/movie.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AdminService {
//   private adminUrl = '/api/admin/movies';

//   constructor(private http: HttpClient) {}

//   addMovieFromOmdb(imdbId: string): Observable<Movie> {
//     return this.http.post<Movie>(`${this.adminUrl}/from-omdb`, null, {
//       params: { imdbId }
//     });
//   }

//   removeMovie(id: number): Observable<void> {
//     return this.http.delete<void>(`${this.adminUrl}/${id}`);
//   }

//   removeMovieByImdbId(imdbId: string): Observable<void> {
//     return this.http.delete<void>(`${this.adminUrl}/by-imdb/${imdbId}`);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:3000/api/admin'; // Adjust based on your backend API

  constructor(private http: HttpClient) {}

  // Add a movie by IMDb ID (backend will fetch details from OMDB)
  addMovieFromOmdb(imdbId: string): Observable<Movie> {
    return this.http.post<Movie>(`${this.apiUrl}/movies`, { imdbId });
  }

  // Add a movie with full details
  addMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(`${this.apiUrl}/movies`, movie);
  }

  // Remove a movie by ID
//   removeMovie(id: string): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/movies/${id}`);
//   }
    removeMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/movies/${id}`);
    }

  // Remove a movie by IMDb ID
  removeMovieByImdbId(imdbId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/movies/imdb/${imdbId}`);
  }
}