package com.intellectsia.taskmanager.service;

import com.intellectsia.taskmanager.entity.Task;
import com.intellectsia.taskmanager.entity.User;
import com.intellectsia.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // ✅ CREATE TASK
    public Task createTask(String title, String description, User user) {

        Task task = new Task(title, description, user);
        return taskRepository.save(task);
    }

    // ✅ GET USER TASKS
    public List<Task> getUserTasks(User user) {
        return taskRepository.findByUser(user);
    }

    // ✅ UPDATE TASK (USER-WISE)
    public Task updateTask(
            Long taskId,
            String title,
            String description,
            User user) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        task.setTitle(title);
        task.setDescription(description);

        return taskRepository.save(task);
    }

    // ✅ DELETE TASK (USER-WISE)
    public void deleteTask(Long taskId, User user) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        taskRepository.delete(task);
    }
}
