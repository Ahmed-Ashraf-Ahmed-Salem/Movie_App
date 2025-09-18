// // package com.movieapp.movie.controller;

// // import com.movieapp.movie.entity.User;
// // import com.movieapp.movie.service.UserService;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.web.bind.annotation.PostMapping;
// // import org.springframework.web.bind.annotation.RequestBody;
// // import org.springframework.web.bind.annotation.RequestMapping;
// // import org.springframework.web.bind.annotation.RestController;

// // import java.util.Map;

// // @RestController
// // @RequestMapping("/api/auth")
// // public class AuthController {
    
// //     private final UserService userService;
    
// //     public AuthController(UserService userService) {
// //         this.userService = userService;
// //     }
    
// //     @PostMapping("/register")
// //     public ResponseEntity<User> register(@RequestBody Map<String, String> credentials) {
// //         String username = credentials.get("username");
// //         String password = credentials.get("password");
// //         String role = credentials.get("role");
        
// //         User user = userService.createUser(username, password, role);
// //         return ResponseEntity.ok(user);
// //     }
// // }





// package com.movieapp.movie.controller;

// import com.movieapp.movie.entity.User;
// import com.movieapp.movie.service.UserService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import java.util.Map;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {
    
//     private final UserService userService;
    
//     public AuthController(UserService userService) {
//         this.userService = userService;
//     }
    
//     @PostMapping("/register")
//     public ResponseEntity<?> register(@RequestBody Map<String, String> credentials) {
//         String username = credentials.get("username");
//         String password = credentials.get("password");
//         String role = credentials.get("role");
        
//         // Check if username already exists
//         if (userService.findByUsername(username).isPresent()) {
//             return ResponseEntity.badRequest()
//                 .body("Username already exists. Please choose a different username.");
//         }
        
//         User user = userService.createUser(username, password, role);
//         return ResponseEntity.ok(user);
//     }
// }



// package com.movieapp.movie.controller;

// import com.movieapp.movie.entity.User;
// import com.movieapp.movie.service.UserService;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import java.util.HashMap;
// import java.util.Map;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {
    
//     private final UserService userService;
    
//     public AuthController(UserService userService) {
//         this.userService = userService;
//     }
    
//     @PostMapping("/register")
//     public ResponseEntity<?> register(@RequestBody Map<String, String> credentials) {
//         String username = credentials.get("username");
//         String password = credentials.get("password");
//         String role = credentials.get("role");
        
//         // Check if username already exists
//         if (userService.findByUsername(username).isPresent()) {
//             return ResponseEntity.badRequest()
//                 .body("Username already exists. Please choose a different username.");
//         }
        
//         User user = userService.createUser(username, password, role);
//         return ResponseEntity.ok(user);
//     }
    
//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
//         String username = credentials.get("username");
//         String password = credentials.get("password");
        
//         // Validate input
//         if (username == null || username.trim().isEmpty()) {
//             return ResponseEntity.badRequest().body("Username is required");
//         }
        
//         if (password == null || password.trim().isEmpty()) {
//             return ResponseEntity.badRequest().body("Password is required");
//         }
        
//         // Check if user exists
//         Optional<User> userOptional = userService.findByUsername(username);
//         if (userOptional.isEmpty()) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body("Invalid username or password");
//         }
        
//         User user = userOptional.get();
        
//         // Verify password (you'll need to implement password checking in UserService)
//         if (!userService.checkPassword(user, password)) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body("Invalid username or password");
//         }
        
//         // Create response with user details
//         Map<String, Object> response = new HashMap<>();
//         response.put("message", "Login successful");
//         response.put("user", user);
//         response.put("role", user.getRole());
        
//         return ResponseEntity.ok(response);
//     }
// }

package com.movieapp.movie.controller;

import com.movieapp.movie.entity.User;
import com.movieapp.movie.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200") // 👈 allow Angular frontend
public class AuthController {
    
    private final UserService userService;
    
    public AuthController(UserService userService) {
        this.userService = userService;
    }
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        String role = credentials.get("role");
        
        if (userService.findByUsername(username).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists. Please choose a different one.");
        }
        
        User user = userService.createUser(username, password, role);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        
        Optional<User> userOptional = userService.findByUsername(username);
        if (userOptional.isEmpty() || !userService.checkPassword(userOptional.get(), password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("No account found with this email. Please register first.");
        }
        
        User user = userOptional.get();
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("user", user);
        response.put("role", user.getRole());
        
        return ResponseEntity.ok(response);
    }
}
