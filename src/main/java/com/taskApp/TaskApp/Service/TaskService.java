package com.taskApp.TaskApp.Service;

import org.springframework.stereotype.Service;

import com.taskApp.TaskApp.Dto.TaskDTO;
import com.taskApp.TaskApp.Entity.Task;
import com.taskApp.TaskApp.Entity.User;
import com.taskApp.TaskApp.Repo.TaskRepository;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<TaskDTO> getAllTasksWithUsername() {
        return taskRepository.findAll()
                .stream()
                .map(task -> new TaskDTO(
                        task.getId(),
                        task.getTitle(),
                        task.getDescription(),
                        task.isCompleted(),
                        task.getUser().getUsername() // only username
                ))
                .toList();
    }
    
    public List<Task> getTasksForUser(User user) {
        return taskRepository.findByUser(user);
    }

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    public Task updateTask(Task existingTask, Task updatedTask) {
        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        return taskRepository.save(existingTask);
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id).orElse(null);
    }
}

