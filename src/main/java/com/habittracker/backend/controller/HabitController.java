package com.habittracker.backend.controller;

import com.habittracker.backend.entity.Habit;
import com.habittracker.backend.entity.User;
import com.habittracker.backend.repository.HabitRepository;
import com.habittracker.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/habits")
@CrossOrigin(origins = "http://localhost:5173")
public class HabitController {

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ helper: logged-in user email निकालना
    private String getLoggedInEmail() {
        return (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    }

    // ✅ 1) ADD HABIT
    @PostMapping
    public ResponseEntity<Habit> addHabit(@RequestBody Habit habit) {

        String email = getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        habit.setUser(user);
        habit.setCompleted(false);

        Habit saved = habitRepository.save(habit);
        return ResponseEntity.ok(saved);
    }

    // ✅ 2) GET HABITS (User wise)
    @GetMapping
    public ResponseEntity<List<Habit>> getHabits() {

        String email = getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(habitRepository.findByUser(user));
    }

    // ✅ 3) MARK DONE
    @PutMapping("/{id}/done")
    public ResponseEntity<Habit> markHabitDone(@PathVariable Long id) {

        String email = getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found"));

        // ✅ security: user apna hi habit update kare
        if (!habit.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed ❌");
        }

        habit.setCompleted(true);

        return ResponseEntity.ok(habitRepository.save(habit));
    }

    // ✅ 4) UPDATE HABIT NAME
    @PutMapping("/{id}")
    public ResponseEntity<Habit> updateHabit(@PathVariable Long id,
                                             @RequestBody Habit updatedHabit) {

        String email = getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found"));

        if (!habit.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed ❌");
        }

        habit.setName(updatedHabit.getName());

        return ResponseEntity.ok(habitRepository.save(habit));
    }

    // ✅ 5) DELETE HABIT
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteHabit(@PathVariable Long id) {

        String email = getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found"));

        if (!habit.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed ❌");
        }

        habitRepository.delete(habit);

        return ResponseEntity.ok("Habit deleted ✅");
    }
}
