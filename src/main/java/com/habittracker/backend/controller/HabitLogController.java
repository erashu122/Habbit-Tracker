package com.habittracker.backend.controller;

import com.habittracker.backend.entity.Habit;
import com.habittracker.backend.entity.HabitLog;
import com.habittracker.backend.entity.User;
import com.habittracker.backend.repository.HabitLogRepository;
import com.habittracker.backend.repository.HabitRepository;
import com.habittracker.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "http://localhost:5173")
public class HabitLogController {

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private HabitLogRepository habitLogRepository;

    @Autowired
    private UserRepository userRepository;

    private String getLoggedInEmail() {
        return (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    }

    // ✅ Month logs fetch (Excel table fill करने के लिए)
    // GET /api/logs/month?month=1&year=2026
    @GetMapping("/month")
    public ResponseEntity<?> getMonthLogs(@RequestParam int month, @RequestParam int year) {

        String email = getLoggedInEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Habit> habits = habitRepository.findByUser(user);

        YearMonth ym = YearMonth.of(year, month);
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.atEndOfMonth();

        List<Map<String, Object>> result = new ArrayList<>();

        for (Habit habit : habits) {
            List<HabitLog> logs = habitLogRepository.findByHabitAndLogDateBetween(habit, start, end);

            // date -> done
            Map<String, Boolean> map = new HashMap<>();
            for (HabitLog log : logs) {
                map.put(log.getLogDate().toString(), log.isDone());
            }

            Map<String, Object> habitObj = new HashMap<>();
            habitObj.put("id", habit.getId());
            habitObj.put("name", habit.getName());
            habitObj.put("days", map); // ✅ frontend checkbox fill करेगा

            result.add(habitObj);
        }

        return ResponseEntity.ok(result);
    }

    // ✅ Toggle done for a habit on a date
    // POST /api/logs/toggle
    // Body: { "habitId": 12, "date": "2026-01-18" }
    @PostMapping("/toggle")
    public ResponseEntity<?> toggleLog(@RequestBody Map<String, String> body) {

        String email = getLoggedInEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Long habitId = Long.parseLong(body.get("habitId"));
        LocalDate date = LocalDate.parse(body.get("date"));

        Habit habit = habitRepository.findById(habitId)
                .orElseThrow(() -> new RuntimeException("Habit not found"));

        // ✅ security
        if (!habit.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Not allowed ❌");
        }

        HabitLog log = habitLogRepository.findByHabitAndLogDate(habit, date)
                .orElseGet(() -> new HabitLog(habit, date, false));

        log.setDone(!log.isDone());

        HabitLog saved = habitLogRepository.save(log);

        return ResponseEntity.ok(saved);
    }

    // ✅ Streak API (basic)
    // GET /api/logs/streak
    @GetMapping("/streak")
    public ResponseEntity<?> getStreak() {

        String email = getLoggedInEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Habit> habits = habitRepository.findByUser(user);

        // ✅ Simple streak: consecutive days where ALL habits are done
        int streak = 0;
        LocalDate current = LocalDate.now();

        while (true) {
            boolean allDone = true;

            for (Habit habit : habits) {
                Optional<HabitLog> logOpt = habitLogRepository.findByHabitAndLogDate(habit, current);
                if (logOpt.isEmpty() || !logOpt.get().isDone()) {
                    allDone = false;
                    break;
                }
            }

            if (habits.isEmpty()) allDone = false;

            if (allDone) {
                streak++;
                current = current.minusDays(1);
            } else {
                break;
            }
        }

        Map<String, Object> data = new HashMap<>();
        data.put("streak", streak);

        return ResponseEntity.ok(data);
    }
}
