// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-movie-detail',
//   imports: [],
//   templateUrl: './movie-detail.html',
//   styleUrl: './movie-detail.css'
// })
// export class MovieDetailComponent {

// }





// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// import { MovieService } from '../../../services/movie.service';
// import { Movie } from '../../../models/movie.model';
// import { OmdbService } from '../../../services/omdb.service';

// @Component({
//   selector: 'app-movie-detail',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './movie-detail.component.html',
//   styleUrls: ['./movie-detail.component.css']
// })
// export class MovieDetailComponent implements OnInit {
//   movie: Movie | null = null;
//   isLoading = false;
//   errorMessage = '';
//   additionalDetails: any = null;

//   constructor(
//     private route: ActivatedRoute,
//     private router: Router,
//     private movieService: MovieService,
//     private omdbService: OmdbService
//   ) {}

//   ngOnInit(): void {
//     this.loadMovieDetails();
//   }

//   // loadMovieDetails(): void {
//   //   const imdbId = this.route.snapshot.paramMap.get('id');
    
//   //   if (!imdbId) {
//   //     this.errorMessage = 'Movie not found';
//   //     return;
//   //   }

//   //   // First try to get from local database
//   //   const localMovie = this.movieService.getMovies().find(m => m.imdbId === imdbId);
    
//   //   if (localMovie) {
//   //     this.movie = localMovie;
//   //     this.loadAdditionalDetails(imdbId);
//   //   } else {
//   //     // If not in local DB, fetch from OMDB API
//   //     this.isLoading = true;
//   //     this.omdbService.getMovieDetails(imdbId).subscribe({
//   //       next: (data: any) => {
//   //         this.isLoading = false;
//   //         if (data.Response === 'True') {
//   //           this.movie = {
//   //             imdbId: data.imdbID,
//   //             title: data.Title,
//   //             year: data.Year,
//   //             type: data.Type,
//   //             posterUrl: data.Poster,
//   //             rating: data.imdbRating !== 'N/A' ? parseFloat(data.imdbRating) : undefined
//   //           };
//   //           this.additionalDetails = data;
//   //         } else {
//   //           this.errorMessage = 'Movie not found';
//   //         }
//   //       },
//   //       error: (error) => {
//   //         this.isLoading = false;
//   //         this.errorMessage = 'Error loading movie details';
//   //         console.error('Error:', error);
//   //       }
//   //     });
//   //   }
//   // }
//     loadMovieDetails(): void {
//     const imdbId = this.route.snapshot.paramMap.get('id');
    
//     if (!imdbId) {
//       this.errorMessage = 'Movie not found';
//       return;
//     }

//     // First try to get from local database
//     const localMovie = this.movieService.getMovies().find((m: Movie) => m.imdbId === imdbId);
    
//     if (localMovie) {
//       this.movie = localMovie;
//       this.loadAdditionalDetails(imdbId);
//     } else {
//       // If not in local DB, fetch from OMDB API
//       this.isLoading = true;
//       this.omdbService.getMovieDetails(imdbId).subscribe({
//         next: (data: any) => {
//           this.isLoading = false;
//           if (data.Response === 'True') {
//             this.movie = {
//               imdbId: data.imdbID,
//               title: data.Title,
//               year: data.Year,
//               type: data.Type,
//               posterUrl: data.Poster,
//               rating: data.imdbRating !== 'N/A' ? parseFloat(data.imdbRating) : undefined
//             };
//             this.additionalDetails = data;
//           } else {
//             this.errorMessage = 'Movie not found';
//           }
//         },
//         error: (error) => {
//           this.isLoading = false;
//           this.errorMessage = 'Error loading movie details';
//           console.error('Error:', error);
//         }
//       });
//     }
//   }

//   loadAdditionalDetails(imdbID: string): void {
//     this.omdbService.getMovieDetails(imdbID).subscribe({
//       next: (data: any) => {
//         if (data.Response === 'True') {
//           this.additionalDetails = data;
//         }
//       },
//       error: (error) => {
//         console.error('Error loading additional details:', error);
//       }
//     });
//   }

//   goBack(): void {
//     this.router.navigate(['/user-dashboard']);
//   }

//   handleImageError(event: Event): void {
//     const img = event.target as HTMLImageElement;
//     img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkZGRkIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgZmlsbD0iIzk5OSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPg==';
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MovieService } from '../../../services/movie.service';
import { Movie } from '../../../models/movie.model';
import { OmdbService } from '../../../services/omdb.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.css']
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | null = null;
  isLoading = false;
  errorMessage = '';
  additionalDetails: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private omdbService: OmdbService
  ) {}

  ngOnInit(): void {
    this.loadMovieDetails();
  }

  loadMovieDetails(): void {
    const imdbId = this.route.snapshot.paramMap.get('id');
    
    if (!imdbId) {
      this.errorMessage = 'Movie not found';
      return;
    }

    // First try to get from local database
    this.movieService.getMovies().subscribe(movies => {
      const localMovie = movies.find((m: Movie) => m.imdbId === imdbId);
      
      if (localMovie) {
        this.movie = localMovie;
        this.loadAdditionalDetails(imdbId);
      } else {
        // If not in local DB, fetch from OMDB API
        this.isLoading = true;
        this.omdbService.getMovieDetails(imdbId).subscribe({
          next: (data: any) => {
            this.isLoading = false;
            if (data.Response === 'True') {
              this.movie = {
                imdbId: data.imdbID,
                title: data.Title,
                year: data.Year,
                type: data.Type,
                posterUrl: data.Poster, // Changed from posterUrl to poster
                rating: data.imdbRating !== 'N/A' ? parseFloat(data.imdbRating) : undefined
              };
              this.additionalDetails = data;
            } else {
              this.errorMessage = 'Movie not found';
            }
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = 'Error loading movie details';
            console.error('Error:', error);
          }
        });
      }
    });
  }

  loadAdditionalDetails(imdbID: string): void {
    this.omdbService.getMovieDetails(imdbID).subscribe({
      next: (data: any) => {
        if (data.Response === 'True') {
          this.additionalDetails = data;
        }
      },
      error: (error) => {
        console.error('Error loading additional details:', error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/user-dashboard']);
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkZGRkIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgZmlsbD0iIzk5OSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPg==';
  }
}