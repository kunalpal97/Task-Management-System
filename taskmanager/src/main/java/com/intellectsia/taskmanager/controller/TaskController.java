package com.intellectsia.taskmanager.controller;

import com.intellectsia.taskmanager.dto.TaskRequest;
import com.intellectsia.taskmanager.entity.User;
import com.intellectsia.taskmanager.repository.UserRepository;
import com.intellectsia.taskmanager.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;
    private final UserRepository userRepository;

    public TaskController(
            TaskService taskService,
            UserRepository userRepository) {
        this.taskService = taskService;
        this.userRepository = userRepository;
    }

    // ✅ CREATE TASK
    @PostMapping
    public ResponseEntity<?> createTask(
            @RequestBody TaskRequest request,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        return ResponseEntity.ok(
                taskService.createTask(
                        request.getTitle(),
                        request.getDescription(),
                        user
                )
        );
    }

    // ✅ GET ALL TASKS
    @GetMapping
    public ResponseEntity<?> getTasks(Authentication authentication) {

        User user = getLoggedInUser(authentication);

        return ResponseEntity.ok(
                taskService.getUserTasks(user)
        );
    }

    // ✅ UPDATE TASK
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(
            @PathVariable Long id,
            @RequestBody TaskRequest request,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        return ResponseEntity.ok(
                taskService.updateTask(
                        id,
                        request.getTitle(),
                        request.getDescription(),
                        user
                )
        );
    }

    // ✅ DELETE TASK
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        taskService.deleteTask(id, user);

        return ResponseEntity.ok("Task deleted successfully");
    }

    // 🔹 COMMON METHOD
    private User getLoggedInUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}
