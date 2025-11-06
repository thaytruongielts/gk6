import React, { useState } from 'react';
import { tests } from './data/examData';
import TestPaper from './components/TestPaper';
import { QuestionType, DictionaryQuestion, MultipleChoiceQuestion, NoticeQuestion, WordFormQuestion } from './types';

const App: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: string | number }>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleSelectAnswer = (questionId: string, answer: string | number) => {
    if (showAnswers) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleCheckAnswers = () => {
    let correctCount = 0;
    let totalQuestions = 0;

    tests.forEach(test => {
      test.sections.forEach(section => {
        section.questions.forEach(question => {
          if (question.type === QuestionType.MultipleChoice || question.type === QuestionType.Notice) {
            const q = question as MultipleChoiceQuestion | NoticeQuestion;
            totalQuestions++;
            if (selectedAnswers[q.id] === q.correctAnswer) {
              correctCount++;
            }
          } else if (question.type === QuestionType.WordForm) {
            const q = question as WordFormQuestion;
            totalQuestions++;
            const userAnswer = (selectedAnswers[q.id] as string || '').trim().toLowerCase();
            const correctAnswer = q.correctAnswer.trim().toLowerCase();
            if (userAnswer === correctAnswer) {
              correctCount++;
            }
          } else if (question.type === QuestionType.Dictionary) {
            const q = question as DictionaryQuestion;
            q.questions.forEach(subQ => {
              totalQuestions++;
              const userAnswer = (selectedAnswers[subQ.id] as string || '').trim().toLowerCase();
              const correctAnswer = subQ.correctAnswer.trim().toLowerCase();
              if (userAnswer === correctAnswer) {
                correctCount++;
              }
            });
          }
        });
      });
    });

    const finalScore = totalQuestions > 0 ? (correctCount / totalQuestions) * 10 : 0;
    setScore(finalScore);
    setShowAnswers(true);
    // Scroll to the bottom to show the result
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
  };
  
  const handleTryAgain = () => {
    setShowAnswers(false);
    setSelectedAnswers({});
    setScore(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900">SỞ GIÁO DỤC VÀ ĐÀO TẠO</h1>
          <h2 className="text-2xl font-semibold text-slate-700 mt-2">KỲ THI TUYỂN SINH LỚP 6</h2>
          <p className="text-lg text-slate-600">Năm học: 2024 - 2025</p>
          <p className="text-lg font-medium text-slate-600">Môn thi: TIẾNG ANH</p>
        </header>

        <main className="space-y-12">
          {tests.map((test) => (
            <TestPaper
              key={test.id}
              test={test}
              selectedAnswers={selectedAnswers}
              onSelectAnswer={handleSelectAnswer}
              showAnswers={showAnswers}
            />
          ))}
        </main>
        
        <footer className="mt-12 text-center">
            {showAnswers && score !== null && (
              <div className="mb-6 bg-white p-6 rounded-lg shadow-lg border-2 border-blue-500">
                <h3 className="text-2xl font-bold font-sans text-slate-800">Kết quả của bạn</h3>
                <p className="text-5xl font-bold font-sans text-blue-600 my-2">{score.toFixed(2)} / 10</p>
              </div>
            )}
            <button
              onClick={showAnswers ? handleTryAgain : handleCheckAnswers}
              className="font-sans px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105"
            >
              {showAnswers ? 'Làm lại' : 'Nộp bài và xem điểm'}
            </button>
        </footer>
      </div>
    </div>
  );
};

export default App;
