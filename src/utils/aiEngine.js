import { habitSuggestions } from "./aiSuggestions";

export function getAISuggestion(habits) {
  if (!habits || habits.length === 0) {
    return "✨ Aaj ek nayi habit add karo";
  }

  // Missed habit
  const missed = habits.find(h => h.completedToday === false);
  if (missed) {
    return `⚠️ "${missed.name}" aaj miss ho rahi hai`;
  }

  // Match keyword
  for (let h of habits) {
    const match = habitSuggestions.find(s =>
      h.name.toLowerCase().includes(s.key)
    );
    if (match) return match.text;
  }

  // Default motivation
  return "🔥 Great going! Consistency hi success hai";
}
