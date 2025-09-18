// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { SearchBarComponent } from '../../../components/shared/search-bar/search-bar.component';
// // import { MovieListComponent } from '../../../components/shared/movie-list/movie-list.component';
// // import { MovieService } from '../../../services/movie.service';
// // import { Movie } from '../../../models/movie.model';

// // @Component({
// //   selector: 'app-user-dashboard',
// //   standalone: true,
// //   imports: [CommonModule, SearchBarComponent, MovieListComponent],
// //   templateUrl: './user-dashboard.component.html',
// //   styleUrls: ['./user-dashboard.component.css']
// // })
// // export class UserDashboardComponent implements OnInit {
// //   movies: Movie[] = [];
// //   filteredMovies: Movie[] = [];

// //   constructor(private movieService: MovieService) {}

// //   ngOnInit(): void {
// //     this.loadMovies();
// //   }

// //   loadMovies(): void {
// //     this.movies = this.movieService.getMovies();
// //     this.filteredMovies = [...this.movies];
// //   }

// //   onSearch(searchTerm: string): void {
// //     if (!searchTerm.trim()) {
// //       this.filteredMovies = [...this.movies];
// //       return;
// //     }

// //     this.filteredMovies = this.movies.filter(movie =>
// //       movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       movie.year.toString().includes(searchTerm) ||
// //       movie.type.toLowerCase().includes(searchTerm.toLowerCase())
// //     );
// //   }
// // }


// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { SearchBarComponent } from '../../../components/shared/search-bar/search-bar.component';
// import { MovieListComponent } from '../../../components/shared/movie-list/movie-list.component';
// import { MovieService } from '../../../services/movie.service';
// import { Movie } from '../../../models/movie.model';

// @Component({
//   selector: 'app-user-dashboard',
//   standalone: true,
//   imports: [CommonModule, SearchBarComponent, MovieListComponent],
//   templateUrl: './user-dashboard.component.html',
//   styleUrls: ['./user-dashboard.component.css']
// })
// export class UserDashboardComponent implements OnInit {
//   movies: Movie[] = [];
//   filteredMovies: Movie[] = [];

//   constructor(private movieService: MovieService) {}

//   ngOnInit(): void {
//     this.loadMovies();
//   }

//   loadMovies(): void {
//     // Subscribe to the Observable to get the actual movie array
//     this.movieService.getMovies().subscribe({
//       next: (movies) => {
//         this.movies = movies;
//         this.filteredMovies = [...this.movies];
//       },
//       error: (error) => {
//         console.error('Error loading movies:', error);
//         // Handle error appropriately
//       }
//     });
//   }

//   onSearch(searchTerm: string): void {
//     if (!searchTerm.trim()) {
//       this.filteredMovies = [...this.movies];
//       return;
//     }

//     this.filteredMovies = this.movies.filter(movie =>
//       movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       movie.year.toString().includes(searchTerm) ||
//       movie.type.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from '../../../components/shared/search-bar/search-bar.component';
import { MovieListComponent } from '../../../components/shared/movie-list/movie-list.component';
import { MovieService } from '../../../services/movie.service';
import { Movie } from '../../../models/movie.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, MovieListComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    // Subscribe to the Observable to get the actual movie data
    this.movieService.getMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.filteredMovies = [...this.movies];
      },
      error: (error) => {
        console.error('Error loading movies:', error);
        // Handle the error appropriately in your UI
      }
    });
  }

  onSearch(searchTerm: string): void {
    if (!searchTerm.trim()) {
      this.filteredMovies = [...this.movies];
      return;
    }

    this.filteredMovies = this.movies.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.year.toString().includes(searchTerm) ||
      movie.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}