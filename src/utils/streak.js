export function calculateStreak(habits) {
  if (!habits || habits.length === 0) return 0;

  let streak = 0;

  for (let i = habits.length - 1; i >= 0; i--) {
    if (habits[i].completedToday) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function calculateProgress(habits) {
  if (!habits || habits.length === 0) return 0;

  const completed = habits.filter(h => h.completedToday).length;
  return Math.round((completed / habits.length) * 100);
}
