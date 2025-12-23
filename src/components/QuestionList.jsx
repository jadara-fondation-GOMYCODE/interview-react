import QuestionItem from "./QuestionItem";
import { questions } from "../data/questions";

export default function QuestionList({ answers, setAnswers }) {
  return (
    <div>
      {questions.map(q => (
        <QuestionItem
          key={q.id}
          question={q}
          answer={answers.find(a => a.questionId === q.id)}
          setAnswers={setAnswers}
        />
      ))}
    </div>
  );
}
