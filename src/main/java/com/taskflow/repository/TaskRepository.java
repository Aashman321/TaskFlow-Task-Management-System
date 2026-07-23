package com.taskflow.repository;

import com.taskflow.model.Priority;
import com.taskflow.model.Status;
import com.taskflow.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * TaskRepository handles database CRUD operations for Task entities using Spring Data JPA.
 * Inherits standard methods like save(), findById(), findAll(), deleteById().
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    // Custom finder method to filter tasks by status
    List<Task> findByStatus(Status status);

    // Custom finder method to filter tasks by priority
    List<Task> findByPriority(Priority priority);

    // Custom finder method to filter tasks by both status and priority
    List<Task> findByStatusAndPriority(Status status, Priority priority);
}
