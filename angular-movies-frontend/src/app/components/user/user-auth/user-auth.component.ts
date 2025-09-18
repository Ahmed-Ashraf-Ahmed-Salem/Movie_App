// import { Component } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { AuthService } from '../../../services/auth.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-user-login',
//   standalone: true,
//   imports: [FormsModule, CommonModule, RouterModule], // Add RouterModule here
//   templateUrl: './user-login.component.html',
//   styleUrls: ['./user-login.component.css']
// })
// export class UserLoginComponent {
//   username = '';
//   password = '';
//   errorMessage = '';
//   isLoading = false;

//   constructor(private authService: AuthService, private router: Router) {}

//   login(): void {
//     this.isLoading = true;
//     this.errorMessage = '';
    
//     setTimeout(() => {
//       if (this.authService.login(this.username, this.password, 'user')) {
//         this.router.navigate(['/user-dashboard']);
//       } else {
//         this.errorMessage = 'Invalid username or password';
//       }
//       this.isLoading = false;
//     }, 500);
//   }
// }


import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css']
})
export class UserAuthComponent {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;
  isRegisterMode = false; // 👈 toggle between login & register

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password, 'user').subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.user && response.user.role === 'user') {
          this.authService.saveUser(response.user); // save user to localStorage
          this.router.navigate(['/user-dashboard']);
        } else {
          this.errorMessage = 'Access denied. User privileges required.';
          this.authService.logout();
        }
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 401) {
          this.errorMessage = 'No account found with this email. Please register first.';
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }
      }
    });
  }

  register(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.username, this.password, 'user').subscribe({
      next: (response) => {
        this.isLoading = false;
        alert('User registered successfully. You can now login.');
        this.toggleMode(); // switch back to login form
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 400) {
          this.errorMessage = error.error || 'Registration failed';
        } else {
          this.errorMessage = 'Registration failed. Please try again.';
        }
      }
    });
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.username = '';
    this.password = '';
  }
}
