import { getAISuggestion } from "../utils/aiEngine";

export default function AISuggestion({ habits }) {
  const suggestion = getAISuggestion(habits);

  return (
    <div className="ai-card">
      <h4>🤖 AI Coach</h4>
      <p>{suggestion}</p>
    </div>
  );
}
