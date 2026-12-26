package com.taskflow.taskflow.ai;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class TaskAiService {
	private final TaskTools taskTools;
    private final ChatClient chatClient;

    public TaskAiService(ChatClient.Builder builder,TaskTools taskTools) {
        this.chatClient = builder.build();
        this.taskTools=taskTools;
    }

    public String chat(String message) {

        Long pendingId = taskTools.getPendingDeleteTaskId();

        if (pendingId != null) {

            if (message.trim().equalsIgnoreCase("yes")) {

                String result = taskTools.delete(pendingId);

                taskTools.clearPendingDeleteTaskId();

                return result;
            }

            if (message.trim().equalsIgnoreCase("no")) {

                taskTools.clearPendingDeleteTaskId();

                return "Deletion cancelled. Your task was not deleted.";
            }

            return "Please confirm deletion by replying YES or NO.";
        }

        return chatClient.prompt()
                .user(message)
                .tools(taskTools)
                .call()
                .content();
    }
}