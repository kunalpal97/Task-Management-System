package com.intellectsia.taskmanager.controller;

import com.intellectsia.taskmanager.dto.LoginRequest;
import com.intellectsia.taskmanager.dto.SignupRequest;
import com.intellectsia.taskmanager.entity.User;
import com.intellectsia.taskmanager.security.JwtUtil;
import com.intellectsia.taskmanager.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    // ✅ Constructor injection (IMPORTANT)
    public AuthController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    // ===================== REGISTER =====================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody SignupRequest request) {

        userService.registerUser(
                request.getName(),
                request.getEmail(),
                request.getPassword());

        return ResponseEntity.ok("User registered successfully");
    }

    // ===================== LOGIN =====================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        User user = userService.loginUser(
                request.getEmail(),
                request.getPassword());

        // 🔐 JWT token generate
        String token = jwtUtil.generateToken(user.getEmail());

        // 🔁 Response body
        Map<String, String> response = new HashMap<>();
        response.put("token", token);

        return ResponseEntity.ok(response);
    }

    // ✅ LOGOUT API
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // JWT stateless hota hai, isliye server-side kuch clear nahi karte
        return ResponseEntity.ok("Logout successful");
    }

}
