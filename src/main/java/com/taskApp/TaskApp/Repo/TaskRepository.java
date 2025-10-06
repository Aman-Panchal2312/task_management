package com.taskApp.TaskApp.Repo;


import org.springframework.data.jpa.repository.JpaRepository;

import com.taskApp.TaskApp.Entity.Task;
import com.taskApp.TaskApp.Entity.User;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
}
