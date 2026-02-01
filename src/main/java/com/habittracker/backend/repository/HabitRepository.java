package com.habittracker.backend.repository;

import com.habittracker.backend.entity.Habit;
import com.habittracker.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HabitRepository extends JpaRepository<Habit, Long> {
    List<Habit> findByUser(User user);
}
