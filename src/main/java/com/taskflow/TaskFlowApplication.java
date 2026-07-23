package com.taskflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * TaskFlowApplication is the main entry point for the TaskFlow Spring Boot application.
 * The @SpringBootApplication annotation enables auto-configuration, component scanning,
 * and configuration properties scanning.
 */
@SpringBootApplication
public class TaskFlowApplication {

    public static void main(String[] args) {
        // Starts the Spring Boot application and embedded server (Tomcat on port 8080)
        SpringApplication.run(TaskFlowApplication.class, args);
    }
}
