import QuestionList from "./QuestionList";
import { questions } from "../data/questions";
import jsPDF from "jspdf";

export default function InterviewForm({ answers, setAnswers }) {
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Student Interview Report", 10, 10);

    answers.forEach((a, i) => {
      const q = questions.find(q => q.id === a.questionId);
      doc.setFontSize(12);
      doc.text(`${i + 1}. ${q.question}`, 10, 20 + i * 20);
      doc.text(`Answer: ${a.response}`, 10, 25 + i * 20);
      doc.text(`Evaluation: ${a.evaluation} | Points: ${a.points}`, 10, 30 + i * 20);
    });

    const totalPoints = answers.reduce((sum, a) => sum + a.points, 0);
    doc.text(`Total Score: ${totalPoints}`, 10, 40 + answers.length * 20);

    doc.save("Interview_Report.pdf");
  };

  return (
    <div>
      <h2>Interview Questions</h2>
      <QuestionList answers={answers} setAnswers={setAnswers} />
      <button onClick={generatePDF} style={{ marginTop: "20px" }}>
        Generate PDF
      </button>
    </div>
  );
}
