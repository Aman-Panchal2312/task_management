package com.taskApp.TaskApp.Controller;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.taskApp.TaskApp.Dto.TaskDTO;
import com.taskApp.TaskApp.Entity.Task;
import com.taskApp.TaskApp.Entity.User;
import com.taskApp.TaskApp.Service.CustomUserDetailsService;
import com.taskApp.TaskApp.Service.TaskService;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(
	    origins = "http://localhost:4200",
	    allowedHeaders = "*",
	    methods = { RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS },
	    allowCredentials = "true"
	)
public class TaskController {

    private final TaskService taskService;
    private final CustomUserDetailsService userService;

    public TaskController(TaskService taskService, CustomUserDetailsService userService) {
        this.taskService = taskService;
        this.userService = userService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<TaskDTO>> getAllTasks(Authentication authentication) {
        User user = userService.getUserFromAuth(authentication);
        return ResponseEntity.ok(taskService.getAllTasksWithUsername());
    }
    
    @GetMapping
    public ResponseEntity<List<Task>> getTasks(Authentication authentication) {
        User user = userService.getUserFromAuth(authentication);
        return ResponseEntity.ok(taskService.getTasksForUser(user));
    }

    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task, Authentication authentication) {
        User user = userService.getUserFromAuth(authentication);
        task.setUser(user);
        return ResponseEntity.ok(taskService.createTask(task));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id, @RequestBody Task updatedTask, Authentication authentication) {
        User user = userService.getUserFromAuth(authentication);
        Task existingTask = taskService.getTaskById(id);

        if (existingTask == null || !existingTask.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Forbidden: Cannot modify other user's task");
        }

        return ResponseEntity.ok(taskService.updateTask(existingTask, updatedTask));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id, Authentication authentication) {
        User user = userService.getUserFromAuth(authentication);
        Task existingTask = taskService.getTaskById(id);

        if (existingTask == null || !existingTask.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Forbidden: Cannot delete other user's task");
        }

        taskService.deleteTask(id);
        return ResponseEntity.ok("Task deleted successfully");
    }
}
