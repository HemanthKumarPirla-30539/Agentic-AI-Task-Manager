package com.taskflow.taskflow.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.taskflow.taskflow.entity.Task;
import com.taskflow.taskflow.repository.TaskRepository;

@Service
public class TaskService {
private TaskRepository taskrepository;
public TaskService(TaskRepository taskrepository) {
	this.taskrepository=taskrepository;
}
public Task createTask(Task task) {
	return taskrepository.save(task);
}
public List<Task> getAllTasks(){
	return taskrepository.findAll();
}
public Task getTaskById(Long id) {
	return taskrepository.findById(id).orElse(null);
}
public void deleteTask(Long id) {
	taskrepository.deleteById(id);
}
public Task updateTask(Long id,Task updatedTask) {
	Task existingTask = taskrepository.findById(id).orElse(null);

    if (existingTask == null) {
        return null;
    }

    existingTask.setTitle(updatedTask.getTitle());
    existingTask.setDescription(updatedTask.getDescription());
    existingTask.setCompleted(updatedTask.isCompleted());

    return taskrepository.save(existingTask);
}
}
