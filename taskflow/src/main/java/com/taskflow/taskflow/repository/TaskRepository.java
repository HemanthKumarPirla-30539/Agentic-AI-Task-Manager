package com.taskflow.taskflow.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.taskflow.taskflow.entity.Task;
//By extending JPARepository Springboot will give us a reday-made methods
public interface TaskRepository extends JpaRepository<Task,Long>{

}
