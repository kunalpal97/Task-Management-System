package com.intellectsia.taskmanager.repository;

import com.intellectsia.taskmanager.entity.Task;
import com.intellectsia.taskmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // User-wise tasks
    List<Task> findByUser(User user);
}
