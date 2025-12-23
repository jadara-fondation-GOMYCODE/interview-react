import { useState } from "react";
import { questions } from "./data/questions";
import InterviewForm from "./components/InterviewForm";

function App() {
  const [answers, setAnswers] = useState(
    questions.map(q => ({
      questionId: q.id,
      response: "",
      evaluation: null,
      points: 0,
    }))
  );

  return (
    <div className="App">
      <h1>HR Interview Evaluation</h1>
      <InterviewForm answers={answers} setAnswers={setAnswers} />
    </div>
  );
}

export default App;
