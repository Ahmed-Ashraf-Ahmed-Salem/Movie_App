// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-movie-list',
//   imports: [],
//   templateUrl: './movie-list.html',
//   styleUrl: './movie-list.css'
// })
// export class MovieListComponent {

// }
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie } from '../../../models/movie.model';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css']
})
export class MovieListComponent {
  @Input() movies: Movie[] = [];

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/default-movie.png';
  }
}