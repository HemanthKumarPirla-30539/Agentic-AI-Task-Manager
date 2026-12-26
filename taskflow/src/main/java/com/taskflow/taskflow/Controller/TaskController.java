package com.taskflow.taskflow.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taskflow.taskflow.entity.Task;
import com.taskflow.taskflow.service.TaskService;
@CrossOrigin(origins = "http://localhost:5173")

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
private TaskService taskservice;

public TaskController(TaskService taskservice) {
	this.taskservice=taskservice;
}
@PostMapping("/addTask")
public Task createTask(@RequestBody Task task) {
	return taskservice.createTask(task);
}
@GetMapping("/getTask")
public List<Task> getAllTasks() {
	return taskservice.getAllTasks();
}
@GetMapping("/{id}")
public Task getTaskById(@PathVariable Long id) {
	return taskservice.getTaskById(id);
}
@DeleteMapping("/{id}")
public void deleteTask(@PathVariable Long id) {
	taskservice.deleteTask(id);
}
@PutMapping("/{id}")
public Task updateTask(@PathVariable Long id,@RequestBody Task updateTask) {
	return taskservice.updateTask(id, updateTask);
}

}
