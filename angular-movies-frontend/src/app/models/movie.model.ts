// export interface Movie {
//   id?: number;
//   imdbID: string;
//   title: string;
//   year: string;
//   type: string;
//   poster: string;
//   rating?: number;
//   userRating?: number;
// }


export interface Movie {
  id?: number;
  imdbId: string;  // Change from imdbID to imdbId to match backend
  title: string;
  year: string;
  type: string;
  posterUrl: string;  // Change from poster to posterUrl to match backend
  rating?: number;
  userRating?: number;
}