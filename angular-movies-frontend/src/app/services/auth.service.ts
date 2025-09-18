// import { Injectable } from '@angular/core';
// import { User } from '../models/user.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private currentUser: User | null = null;

//   login(username: string, password: string, role: 'admin' | 'user'): boolean {
//     // For now, using mock authentication
//     // Later connect to Spring Boot backend
//     if (role === 'admin' && username === 'admin' && password === 'admin') {
//       this.currentUser = { id: 1, username, password, role };
//       localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
//       return true;
//     } else if (role === 'user' && username === 'user' && password === 'user') {
//       this.currentUser = { id: 2, username, password, role };
//       localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
//       return true;
//     }
//     return false;
//   }

//   logout(): void {
//     this.currentUser = null;
//     localStorage.removeItem('currentUser');
//   }

//   getCurrentUser(): User | null {
//     if (!this.currentUser) {
//       const userStr = localStorage.getItem('currentUser');
//       if (userStr) {
//         this.currentUser = JSON.parse(userStr);
//       }
//     }
//     return this.currentUser;
//   }

//   isAdmin(): boolean {
//     const user = this.getCurrentUser();
//     return user ? user.role === 'admin' : false;
//   }

//   isLoggedIn(): boolean {
//     return this.getCurrentUser() !== null;
//   }
// }

// import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { User } from '../models/user.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private currentUser: User | null = null;

//   constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

//   login(username: string, password: string, role: 'admin' | 'user'): boolean {
//     // Mock authentication - replace with actual API calls later
//     if (role === 'admin' && username === 'admin' && password === 'admin') {
//       this.currentUser = { id: 1, username, password, role };
//       if (isPlatformBrowser(this.platformId)) {
//         localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
//       }
//       return true;
//     } else if (role === 'user' && username === 'user' && password === 'user') {
//       this.currentUser = { id: 2, username, password, role };
//       if (isPlatformBrowser(this.platformId)) {
//         localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
//       }
//       return true;
//     }
//     return false;
//   }

//   logout(): void {
//     this.currentUser = null;
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('currentUser');
//     }
//   }

//   getCurrentUser(): User | null {
//     if (!this.currentUser && isPlatformBrowser(this.platformId)) {
//       const userStr = localStorage.getItem('currentUser');
//       if (userStr) {
//         this.currentUser = JSON.parse(userStr);
//       }
//     }
//     return this.currentUser;
//   }

//   isAdmin(): boolean {
//     const user = this.getCurrentUser();
//     return user ? user.role === 'admin' : false;
//   }

//   isLoggedIn(): boolean {
//     return this.getCurrentUser() !== null;
//   }
// }



// import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { HttpClient } from '@angular/common/http';
// import { Observable, tap, catchError, throwError } from 'rxjs';
// import { User } from '../models/user.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private currentUser: User | null = null;
//   private apiUrl = 'http://localhost:8080/api/auth'; // Update with your backend URL

//   constructor(
//     @Inject(PLATFORM_ID) private platformId: Object,
//     private http: HttpClient
//   ) {}

//   // Updated login method to call the backend API
//   login(username: string, password: string, role: string): Observable<any> {
//     return this.http.post(`${this.apiUrl}/login`, { username, password }).pipe(
//       tap((response: any) => {
//         // Store user data in localStorage
//         if (response && response.user) {
//           this.currentUser = response.user;
//           if (isPlatformBrowser(this.platformId)) {
//             localStorage.setItem('currentUser', JSON.stringify(response.user));
//             localStorage.setItem('userRole', response.user.role);
//           }
//         }
//       }),
//       catchError((error) => {
//         // Handle error and rethrow for component to handle
//         return throwError(() => error);
//       })
//     );
//   }

//   logout(): void {
//     this.currentUser = null;
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('currentUser');
//       localStorage.removeItem('userRole');
//     }
//   }

//   getCurrentUser(): User | null {
//     if (!this.currentUser && isPlatformBrowser(this.platformId)) {
//       const userStr = localStorage.getItem('currentUser');
//       if (userStr) {
//         this.currentUser = JSON.parse(userStr);
//       }
//     }
//     return this.currentUser;
//   }

//   isAdmin(): boolean {
//     const user = this.getCurrentUser();
//     return user ? user.role === 'admin' : false;
//   }

//   isLoggedIn(): boolean {
//     return this.getCurrentUser() !== null;
//   }

//   // Register method if needed
//   register(username: string, password: string, role: string): Observable<any> {
//     return this.http.post(`${this.apiUrl}/register`, { username, password, role });
//   }
// }

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl = 'http://localhost:8080/api/auth'; // 👈 backend URL

//   constructor(private http: HttpClient) {}

//   login(username: string, password: string, role: string): Observable<any> {
//     return this.http.post(`${this.apiUrl}/login`, { username, password, role });
//   }

//   register(username: string, password: string, role: string): Observable<any> {
//     return this.http.post(`${this.apiUrl}/register`, { username, password, role });
//   }

//   logout(): void {
//     localStorage.removeItem('user');
//   }

//   saveUser(user: any): void {
//     localStorage.setItem('user', JSON.stringify(user));
//   }

//   getUser(): any {
//     return JSON.parse(localStorage.getItem('user') || 'null');
//   }

//   isLoggedIn(): boolean {
//     return !!this.getUser();
//   }

//   isAdmin(): boolean {
//     const user = this.getUser();
//     return user && user.role === 'admin';
//   }
// }




import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth'; // backend URL

  constructor(private http: HttpClient) {}

  login(username: string, password: string, role: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { username, password, role });
  }

  register(username: string, password: string, role: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { username, password, role });
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('user');
    }
  }

  saveUser(user: any): void {
    if (this.isBrowser()) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  getUser(): any {
    if (this.isBrowser()) {
      return JSON.parse(localStorage.getItem('user') || 'null');
    }
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }

  isAdmin(): boolean {
    const user = this.getUser();
    return user && user.role === 'admin';
  }

  // 👇 helper to check if running in browser
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
