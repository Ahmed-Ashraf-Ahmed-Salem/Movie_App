// package com.movieapp.movie.service;

// import com.movieapp.movie.entity.User;
// import com.movieapp.movie.repository.UserRepository;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// import java.time.LocalDateTime;
// import java.util.Optional;

// @Service
// public class UserService {
    
//     private final UserRepository userRepository;
//     private final PasswordEncoder passwordEncoder;
    
//     public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
//         this.userRepository = userRepository;
//         this.passwordEncoder = passwordEncoder;
//     }
    
//     public Optional<User> findByUsername(String username) {
//         return userRepository.findByUsername(username);
//     }
    
//     public User createUser(String username, String password, String role) {
//         if (userRepository.existsByUsername(username)) {
//             throw new RuntimeException("Username already exists");
//         }
        
//         User user = new User();
//         user.setUsername(username);
//         user.setPassword(passwordEncoder.encode(password));
//         user.setRole(role);
//         user.setCreatedAt(LocalDateTime.now());
        
//         return userRepository.save(user);
//     }
// }







// package com.movieapp.movie.service;

// import com.movieapp.movie.entity.User;
// import com.movieapp.movie.repository.UserRepository;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// import java.time.LocalDateTime;
// import java.util.Optional;

// @Service
// public class UserService {
    
//     private final UserRepository userRepository;
//     private final PasswordEncoder passwordEncoder;
    
//     public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
//         this.userRepository = userRepository;
//         this.passwordEncoder = passwordEncoder;
//     }
    
//     public Optional<User> findByUsername(String username) {
//         return userRepository.findByUsername(username);
//     }
    
//     public User createUser(String username, String password, String role) {
//         // Check if username already exists
//         if (userRepository.existsByUsername(username)) {
//             throw new RuntimeException("Username already exists. Please choose a different username.");
//         }
        
//         User user = new User();
//         user.setUsername(username);
//         user.setPassword(passwordEncoder.encode(password));
//         user.setRole(role);
//         user.setCreatedAt(LocalDateTime.now());
        
//         return userRepository.save(user);
//     }

    
// }

package com.movieapp.movie.service;

import com.movieapp.movie.entity.User;
import com.movieapp.movie.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
    
    public User createUser(String username, String password, String role) {
        // Check if username already exists
        if (userRepository.existsByUsername(username)) {
            throw new RuntimeException("Username already exists. Please choose a different username.");
        }
        
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);
        user.setCreatedAt(LocalDateTime.now());
        
        return userRepository.save(user);
    }
    
    // Add this method to check passwords
    public boolean checkPassword(User user, String rawPassword) {
        return passwordEncoder.matches(rawPassword, user.getPassword());
    }
}