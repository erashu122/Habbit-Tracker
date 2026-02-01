package com.habittracker.backend.repository;

import com.habittracker.backend.entity.Habit;
import com.habittracker.backend.entity.HabitLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface HabitLogRepository extends JpaRepository<HabitLog, Long> {

    Optional<HabitLog> findByHabitAndLogDate(Habit habit, LocalDate logDate);

    List<HabitLog> findByHabit(Habit habit);

    List<HabitLog> findByHabitAndLogDateBetween(Habit habit, LocalDate start, LocalDate end);
}
