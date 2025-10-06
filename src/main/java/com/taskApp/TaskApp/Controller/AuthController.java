package com.taskApp.TaskApp.Controller;

import com.taskApp.TaskApp.Dto.LoginRequest;
import com.taskApp.TaskApp.Dto.RegisterRequest;
import com.taskApp.TaskApp.Auth.JwtUtil;
import com.taskApp.TaskApp.Dto.JwtResponse;
import com.taskApp.TaskApp.Entity.User;
import com.taskApp.TaskApp.Repo.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(
	    origins = "http://localhost:4200",
	    allowedHeaders = "*",
	    methods = { RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS },
	    allowCredentials = "true"
	)
public class AuthController {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepo, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Validated @RequestBody RegisterRequest req) {
        if (userRepo.existsByUsername(req.getUsername())) {
            return ResponseEntity.badRequest().body("Username already taken");
        }

        // Using empty string for email for now
        User u = new User(req.getUsername(), req.getEmail(), passwordEncoder.encode(req.getPassword()));
        userRepo.save(u);

        return ResponseEntity.ok("Registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Validated @RequestBody LoginRequest req) {
        return userRepo.findByUsername(req.getUsername()).map(user -> {
            if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
                return ResponseEntity.status(401).body("Invalid credentials");
            }

            String token = jwtUtil.generateToken(user.getUsername());
            return ResponseEntity.ok(new JwtResponse(token));
        }).orElse(ResponseEntity.status(401).body("Invalid credentials"));
    }
}
