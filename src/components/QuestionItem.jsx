const evaluationLevels = [
  { label: "Excellent", value: 5, color: "green" },
  { label: "Good", value: 4, color: "lightgreen" },
  { label: "Average", value: 3, color: "yellow" },
  { label: "Poor", value: 2, color: "orange" },
  { label: "None", value: 0, color: "red" },
];

export default function QuestionItem({ question, answer, setAnswers }) {
  const handleEvaluation = (level) => {
    setAnswers(prev =>
      prev.map(a =>
        a.questionId === question.id
          ? { ...a, evaluation: level.label, points: level.value }
          : a
      )
    );
  };

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <p>{question.id}. {question.question} ({question.skill})</p>
      <textarea
        rows={3}
        value={answer.response}
        onChange={e => {
          const val = e.target.value;
          setAnswers(prev => prev.map(a => 
            a.questionId === question.id ? { ...a, response: val } : a
          ));
        }}
      />
      <div style={{ marginTop: "5px" }}>
        {evaluationLevels.map(level => (
          <button
            key={level.label}
            onClick={() => handleEvaluation(level)}
            style={{
              backgroundColor: level.color,
              marginRight: "5px",
              padding: "5px 10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            {level.label}
          </button>
        ))}
      </div>
      <p>Points: {answer.points}</p>
    </div>
  );
}
