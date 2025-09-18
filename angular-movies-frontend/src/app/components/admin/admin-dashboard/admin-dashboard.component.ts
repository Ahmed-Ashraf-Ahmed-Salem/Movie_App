import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MovieService } from '../../../services/movie.service';
import { OmdbService } from '../../../services/omdb.service';
import { AdminService } from '../../../services/admin.service';
import { Movie } from '../../../models/movie.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  searchQuery = '';
  searchResults: any[] = [];
  databaseMovies: Movie[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private movieService: MovieService,
    private omdbService: OmdbService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.loadDatabaseMovies();
  }

  // Load movies from the backend database
  loadDatabaseMovies(): void {
    this.isLoading = true;
    this.movieService.getMovies().subscribe({
      next: (movies: Movie[]) => {
        this.databaseMovies = movies;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading movies from database', error);
        this.errorMessage = 'Error loading movies from database';
        this.isLoading = false;
      }
    });
  }

  // Search movies using OMDB API
  searchMovies(): void {
    if (!this.searchQuery.trim()) {
      this.errorMessage = 'Please enter a search term';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.searchResults = [];

    this.omdbService.searchMovies(this.searchQuery).subscribe({
      next: (data: any) => {
        this.isLoading = false;
        if (data.Response === 'True') {
          this.searchResults = data.Search || [];
        } else {
          this.errorMessage = data.Error || 'No movies found';
          this.searchResults = [];
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Error searching movies. Please try again.';
        console.error('Search error:', error);
        this.searchResults = [];
      }
    });
  }

    addMovie(movieData: any): void {
  this.isLoading = true;
  this.errorMessage = '';
  this.successMessage = '';
  
  // Use admin service to add movie via backend
  this.adminService.addMovieFromOmdb(movieData.imdbID).subscribe({
    next: (movie: Movie) => {
      this.isLoading = false;
      this.successMessage = `"${movie.title}" has been added to the database`;
      this.loadDatabaseMovies(); // Refresh the list
    },
    error: (error) => {
      this.isLoading = false;
      this.errorMessage = 'Error adding movie to database. It might already exist.';
      console.error('Error adding movie', error);
    }
  });
}
  // Add a movie to the database using the backend API
  // addMovie(movieData: any): void {
  //   this.isLoading = true;
  //   this.errorMessage = '';
  //   this.successMessage = '';
    
  //   // First get detailed movie information from OMDB
  //   this.omdbService.getMovieDetails(movieData.imdbID).subscribe({
  //     next: (detailedData: any) => {
  //       if (detailedData.Response === 'True') {
  //         // Convert to our Movie model format
  //         const movie: Movie = {
  //           imdbId: detailedData.imdbID,
  //           title: detailedData.Title,
  //           year: detailedData.Year,
  //           type: detailedData.Type,
  //           posterUrl: detailedData.Poster,
  //           rating: detailedData.imdbRating !== 'N/A' ? parseFloat(detailedData.imdbRating) : undefined
  //         };

  //         // Use admin service to add to backend
  //         this.adminService.addMovie(movie).subscribe({
  //           next: (addedMovie: Movie) => {
  //             this.isLoading = false;
  //             this.successMessage = `"${addedMovie.title}" has been added to the database`;
  //             this.loadDatabaseMovies(); // Refresh the list
  //             this.clearMessages();
  //           },
  //           error: (error) => {
  //             this.isLoading = false;
  //             this.errorMessage = 'Error adding movie to database. It might already exist.';
  //             console.error('Error adding movie:', error);
  //             this.clearMessages();
  //           }
  //         });
  //       } else {
  //         this.isLoading = false;
  //         this.errorMessage = detailedData.Error || 'Error fetching movie details';
  //         this.clearMessages();
  //       }
  //     },
  //     error: (error) => {
  //       this.isLoading = false;
  //       this.errorMessage = 'Error getting movie details. Please try again.';
  //       console.error('Error getting movie details:', error);
  //       this.clearMessages();
  //     }
  //   });
  // }

  // Remove a movie from the database using the backend API
  removeMovie(imdbId: string): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    // Find the movie in our local list to get its ID
    const movieToRemove = this.databaseMovies.find(m => m.imdbId === imdbId);
    
    if (movieToRemove && movieToRemove.id) {
      this.adminService.removeMovie(movieToRemove.id).subscribe({
        next: () => {
          this.successMessage = `"${movieToRemove.title}" has been removed from the database`;
          this.loadDatabaseMovies(); // Refresh the list
          this.clearMessages();
        },
        error: (error) => {
          this.errorMessage = 'Error removing movie from database';
          console.error('Error removing movie:', error);
          this.clearMessages();
        }
      });
    } else {
      // If we don't have the ID, try using the IMDb ID
      this.adminService.removeMovieByImdbId(imdbId).subscribe({
        next: () => {
          this.successMessage = 'Movie has been removed from the database';
          this.loadDatabaseMovies(); // Refresh the list
          this.clearMessages();
        },
        error: (error) => {
          this.errorMessage = 'Error removing movie from database';
          console.error('Error removing movie:', error);
          this.clearMessages();
        }
      });
    }
  }

  // Check if a movie is already in the database
  isMovieInDatabase(imdbId: string): boolean {
    return this.databaseMovies.some(movie => movie.imdbId === imdbId);
  }

  // Handle image loading errors
  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/default-movie.png';
  }

  // Clear messages after a delay
  clearMessages(): void {
    setTimeout(() => {
      this.errorMessage = '';
      this.successMessage = '';
    }, 5000);
  }
}