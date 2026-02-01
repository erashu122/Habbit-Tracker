import { calculateStreak, calculateProgress } from "../utils/streak";

export default function StreakCard({ habits }) {
  const streak = calculateStreak(habits);
  const progress = calculateProgress(habits);

  return (
    <div className="streak-card">
      <div className="streak-left">
        <h3>🔥 {streak} Day Streak</h3>
        <p>Consistency is power</p>
      </div>

      <div className="streak-right">
        <div className="progress-circle">
          {progress}%
        </div>
      </div>
    </div>
  );
}
