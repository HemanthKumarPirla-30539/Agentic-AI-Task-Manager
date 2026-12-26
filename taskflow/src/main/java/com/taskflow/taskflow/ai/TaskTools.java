package com.taskflow.taskflow.ai;

import java.util.List;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.RequestBody;

import com.taskflow.taskflow.entity.Task;
import com.taskflow.taskflow.service.TaskService;

@Component
public class TaskTools {

    private final TaskService taskService;

    public TaskTools(TaskService taskService) {
        this.taskService = taskService;
    }

    @Tool(description = "Retrieve all tasks with their IDs, titles, descriptions and completion statuses. Use this tool to find a task when the user refers to it by its title or description.")    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }
     
    @Tool(description = "Create a new task using its title and description")
    public Task createTask(String title, String description) {

        System.out.println("CREATE TASK TOOL CALLED!");

        Task task = new Task();
        task.setTitle(title);
        task.setDescription(description);
        task.setCompleted(false);

        return taskService.createTask(task);
    }
    @Tool(description = "Mark an existing task as completed using its ID. First retrieve the task list to identify the correct ID if the user mentions a task by title.")    
    public Task completeTask(Long id) {
        Task task = taskService.getTaskById(id);
        task.setCompleted(true);
        return taskService.updateTask(id, task);
    }
    @Tool(description = "Update the title and description of an existing task using its ID")
    public Task updateTask(Long id, String title, String description) {

        Task task = taskService.getTaskById(id);

        task.setTitle(title);
        task.setDescription(description);

        return taskService.updateTask(id, task);
    }
    @Tool(description = "Delete a task using its ID. Only call this tool after the user has explicitly confirmed deletion. If the user mentions a task by title, first retrieve all tasks to identify its ID.") 
    public String delete(Long id) {
    	taskService.deleteTask(id);
    	return "task with id"+id+"removed sucessfully";
    }
    private Long pendingDeleteTaskId;

    @Tool(description = "Prepare a task for deletion. Use this when the user requests deletion. It only asks for confirmation and does not delete the task.")
    public String requestDeleteTask(Long id) {

        pendingDeleteTaskId = id;

        return "Ask the user to confirm deletion of task ID " + id
                + ". Do not delete it yet.";
    }
    public Long getPendingDeleteTaskId() {
        return pendingDeleteTaskId;
    }

    public void clearPendingDeleteTaskId() {
        pendingDeleteTaskId = null;
    }
    
}
