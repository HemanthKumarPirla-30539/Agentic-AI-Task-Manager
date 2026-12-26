package com.taskflow.taskflow.Controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taskflow.taskflow.ai.TaskAiService;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")

public class TaskAiController { 
	private final TaskAiService taskAiservice;
	public TaskAiController(TaskAiService taskAiservice) {
		this.taskAiservice=taskAiservice;
	} 
	  @PostMapping("/chat")
	    public String chat(@RequestBody String message) {
		  System.out.println("1. Request received: " + message);
		  String response = taskAiservice.chat(message);
		    System.out.println("2. Gemini response received");
  return response; 
	  }
	  }
