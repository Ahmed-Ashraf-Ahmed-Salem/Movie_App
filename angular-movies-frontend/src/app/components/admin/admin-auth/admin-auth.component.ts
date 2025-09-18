// import { Component } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { AuthService } from '../../../services/auth.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-admin-login',
//   standalone: true,
//   imports: [FormsModule, CommonModule, RouterModule], // Add RouterModule here
//   templateUrl: './admin-login.component.html',
//   styleUrls: ['./admin-login.component.css']
// })
// export class AdminLoginComponent {
//   username = '';
//   password = '';
//   errorMessage = '';
//   isLoading = false;

//   constructor(private authService: AuthService, private router: Router) {}

//   login(): void {
//     this.isLoading = true;
//     this.errorMessage = '';
    
//     setTimeout(() => {
//       if (this.authService.login(this.username, this.password, 'admin')) {
//         this.router.navigate(['/admin-dashboard']);
//       } else {
//         this.errorMessage = 'Invalid admin credentials';
//       }
//       this.isLoading = false;
//     }, 500);
//   }
// }


// import { Component } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { AuthService } from '../../../services/auth.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-admin-login',
//   standalone: true,
//   imports: [FormsModule, CommonModule, RouterModule],
//   templateUrl: './admin-login.component.html',
//   styleUrls: ['./admin-login.component.css']
// })
// export class AdminLoginComponent {
//   username = '';
//   password = '';
//   errorMessage = '';
//   isLoading = false;

//   constructor(private authService: AuthService, private router: Router) {}

//   login(): void {
//     this.isLoading = true;
//     this.errorMessage = '';
    
//     // Remove the setTimeout and replace with the API call
//     this.authService.login(this.username, this.password, 'admin').subscribe({
//       next: (response) => {
//         this.isLoading = false;
//         // Check if the user has admin role
//         if (response.user && response.user.role === 'admin') {
//           this.router.navigate(['/admin-dashboard']);
//         } else {
//           this.errorMessage = 'Access denied. Admin privileges required.';
//           this.authService.logout(); // Clear storage if not admin
//         }
//       },
//       error: (error) => {
//         this.isLoading = false;
//         // Handle different error scenarios
//         if (error.status === 401) {
//           this.errorMessage = 'Invalid username or password';
//         } else if (error.status === 400) {
//           this.errorMessage = error.error || 'Invalid input';
//         } else {
//           this.errorMessage = 'Login failed. Please try again.';
//         }
//       }
//     });
//   }
// }


// import { Component } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { AuthService } from '../../../services/auth.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-admin-auth',
//   standalone: true,
//   imports: [FormsModule, CommonModule, RouterModule],
//   templateUrl: './admin-auth.component.html',
//   styleUrls: ['./admin-auth.component.css']
// })
// export class AdminAuthComponent {
//   username = '';
//   password = '';
//   errorMessage = '';
//   isLoading = false;
//   isRegisterMode = false;

//   constructor(private authService: AuthService, private router: Router) {}

//   login(): void {
//     this.isLoading = true;
//     this.errorMessage = '';

//     this.authService.login(this.username, this.password, 'admin').subscribe({
//       next: (response) => {
//         this.isLoading = false;
//         if (response.user && response.user.role === 'admin') {
//           this.router.navigate(['/admin-dashboard']);
//         } else {
//           this.errorMessage = 'Access denied. Admin privileges required.';
//           this.authService.logout();
//         }
//       },
//       error: (error) => {
//         this.isLoading = false;
//         if (error.status === 401) {
//           this.errorMessage = 'Invalid username or password';
//         } else {
//           this.errorMessage = 'Login failed. Please try again.';
//         }
//       }
//     });
//   }

//   register(): void {
//     this.isLoading = true;
//     this.errorMessage = '';

//     this.authService.register(this.username, this.password, 'admin').subscribe({
//       next: (response) => {
//         this.isLoading = false;
//         alert('Admin registered successfully. You can now login.');
//         this.toggleMode();
//       },
//       error: (error) => {
//         this.isLoading = false;
//         if (error.status === 400) {
//           this.errorMessage = error.error || 'Registration failed';
//         } else {
//           this.errorMessage = 'Registration failed. Please try again.';
//         }
//       }
//     });
//   }

//   toggleMode(): void {
//     this.isRegisterMode = !this.isRegisterMode;
//     this.errorMessage = '';
//     this.username = '';
//     this.password = '';
//   }
// }



import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-auth',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './admin-auth.component.html',
  styleUrls: ['./admin-auth.component.css']
})
export class AdminAuthComponent {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;
  isRegisterMode = false;

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password, 'admin').subscribe({
      next: (response) => {
        this.isLoading = false;

        // Grab role from either response.user.role OR response.role
        const role = response?.user?.role || response?.role;

        if (role === 'admin') {
          // Save user data for session if needed
          this.authService.saveUser(response.user || response);

          // Navigate to admin dashboard
          this.router.navigate(['/admin-dashboard']);
        } else {
          this.errorMessage = 'Access denied. Admin privileges required.';
          this.authService.logout();
        }
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 401) {
          this.errorMessage = 'No account found with this email. Please register first.';
        } else if (error.status === 400) {
          this.errorMessage = error.error || 'Invalid input';
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }
      }
    });
  }

  register(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.username, this.password, 'admin').subscribe({
      next: () => {
        this.isLoading = false;
        alert('Admin registered successfully. You can now login.');
        this.toggleMode();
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

