import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OmdbService {
  private apiKey = 'c54e463c'; 
  private apiUrl = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) { }

  searchMovies(title: string): Observable<any> {
    return this.http.get(`${this.apiUrl}?apikey=${this.apiKey}&s=${encodeURIComponent(title)}`);
  }

  getMovieDetails(imdbID: string): Observable<any> {
    return this.http.get(`${this.apiUrl}?apikey=${this.apiKey}&i=${imdbID}`);
  }
}