import React, { Fragment } from 'react';
import { AnyQuestion, NoticeQuestion, MultipleChoiceQuestion, WordFormQuestion, DictionaryQuestion, Test, QuestionType } from '../types';
import { DogLeashSign, NoHuntingSign } from './icons';

interface TestPaperProps {
  test: Test;
  selectedAnswers: { [key: string]: string | number };
  onSelectAnswer: (questionId: string, answer: string | number) => void;
  showAnswers: boolean;
}

const getOptionClassName = (isSelected: boolean, showAnswers: boolean) => {
  const baseSelectedClass = 'bg-blue-100 border-blue-500';
  const baseUnselectedClass = 'bg-white border-gray-300';
  
  if (isSelected) {
      return baseSelectedClass;
  }
  
  if (!showAnswers) {
      return `${baseUnselectedClass} hover:bg-gray-50`;
  }
  
  return baseUnselectedClass;
};

const getInputClassName = (showAnswers: boolean) => {
  if (showAnswers) {
    return 'bg-gray-200 border-gray-300 text-gray-700';
  }
  return 'bg-gray-100 border-gray-300 focus:ring-blue-500 focus:border-blue-500';
};


const QuestionRenderer: React.FC<{
  question: AnyQuestion;
  index: number;
  selectedAnswers: { [key: string]: string | number };
  onSelectAnswer: (questionId: string, answer: string | number) => void;
  showAnswers: boolean;
}> = ({ question, index, selectedAnswers, onSelectAnswer, showAnswers }) => {

  const questionNumber = index + 1;

  switch (question.type) {
    case QuestionType.MultipleChoice:
    case QuestionType.Notice: {
      const q = question as MultipleChoiceQuestion | NoticeQuestion;
      const selectedOption = selectedAnswers[q.id] as number;

      return (
        <div className="mb-6">
          <p className="mb-2">
            <strong className="font-sans">{questionNumber}.</strong> <span dangerouslySetInnerHTML={{ __html: q.question }}></span>
          </p>
          {q.type === QuestionType.Notice && (
            <div className="my-4 p-4 border-2 border-dashed border-gray-400 rounded-lg flex justify-center items-center bg-yellow-50">
                { q.sign === 'dog_leash' && <DogLeashSign /> }
                { q.sign === 'no_hunting' && <NoHuntingSign /> }
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options.map((option, i) => (
              <button
                key={i}
                onClick={() => onSelectAnswer(q.id, i)}
                disabled={showAnswers}
                className={`font-sans p-3 text-left border rounded-lg transition-all duration-200 ${getOptionClassName(selectedOption === i, showAnswers)} ${!showAnswers && 'cursor-pointer'}`}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                <span dangerouslySetInnerHTML={{ __html: option }}></span>
              </button>
            ))}
          </div>
        </div>
      );
    }
    case QuestionType.WordForm: {
      const q = question as WordFormQuestion;
      
      return (
        <div className="mb-4 flex items-center flex-wrap">
          <strong className="font-sans mr-2">{questionNumber}.</strong>
          <p className="flex-grow flex items-center flex-wrap">
            {q.sentence.split('_____')[0]}
            <input
              type="text"
              value={selectedAnswers[q.id] as string || ''}
              onChange={(e) => onSelectAnswer(q.id, e.target.value)}
              disabled={showAnswers}
              className={`inline-block border-2 rounded-md px-2 mx-1 text-center min-w-[100px] transition-colors duration-200 font-semibold ${getInputClassName(showAnswers)}`}
              aria-label={`Answer for question ${questionNumber}`}
            />
            {q.sentence.split('_____')[1]}
            <span className="font-sans font-bold ml-2">({q.word})</span>
          </p>
        </div>
      );
    }
    case QuestionType.Dictionary: {
        const q = question as DictionaryQuestion;
        return (
            <div className="mb-6">
                 <div className="border-2 border-gray-300 p-4 rounded-lg bg-white shadow-sm">
                    <div className="flex items-center flex-wrap">
                        <span className="text-2xl font-bold font-sans mr-2">{q.entry.word}</span>
                        <span className="text-gray-600 mr-2">UK {q.entry.pronunciationUK}</span>
                        <span className="text-gray-600">US {q.entry.pronunciationUS}</span>
                    </div>
                    <p className="text-lg my-2 italic text-gray-800">{q.entry.definition}</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                        {q.entry.examples.map((ex, i) => <li key={i}>"{ex}"</li>)}
                    </ul>
                 </div>
                 <div className="mt-4 space-y-3">
                    {q.questions.map((subQ, i) => {
                        return (
                         <div key={subQ.id} className="flex items-center flex-wrap">
                            <strong className="font-sans mr-2">{questionNumber + i}.</strong>
                            <p className="flex-grow flex items-center flex-wrap">
                                {subQ.sentence.split('__________')[0]}
                                <input
                                    type="text"
                                    value={selectedAnswers[subQ.id] as string || ''}
                                    onChange={(e) => onSelectAnswer(subQ.id, e.target.value)}
                                    disabled={showAnswers}
                                    className={`inline-block border-2 rounded-md px-2 mx-1 text-center min-w-[120px] transition-colors duration-200 font-semibold ${getInputClassName(showAnswers)}`}
                                    aria-label={`Answer for question ${questionNumber + i}`}
                                />
                                {subQ.sentence.split('__________')[1]}
                            </p>
                        </div>
                    )})}
                 </div>
            </div>
        )
    }
    default:
      return null;
  }
};


const TestPaper: React.FC<TestPaperProps> = ({ test, selectedAnswers, onSelectAnswer, showAnswers }) => {
  let questionCounter = 0;
  
  return (
    <section className="bg-white shadow-xl rounded-xl p-6 sm:p-8 lg:p-10 border-t-8 border-blue-600">
      <h2 className="text-center font-bold text-2xl mb-8 font-sans">{test.title}</h2>
      {test.sections.map((section) => {
        
        let questionsInSection = 0;
        section.questions.forEach(q => {
          if (q.type === QuestionType.Dictionary) {
            questionsInSection += (q as DictionaryQuestion).questions.length;
          } else {
            questionsInSection += 1;
          }
        });
        
        let localQuestionIndex = 0;

        return (
          <Fragment key={section.id}>
            <h3 className="font-bold text-lg mt-8 mb-2 font-sans" dangerouslySetInnerHTML={{ __html: section.title }}></h3>
            <p className="text-md mb-6 italic text-gray-600">{section.instructions}</p>
            {section.questions.map((question) => {
                const questionIndexForRenderer = questionCounter + localQuestionIndex;
                if(question.type === QuestionType.Dictionary){
                    localQuestionIndex += (question as DictionaryQuestion).questions.length;
                } else {
                    localQuestionIndex += 1;
                }
                return <QuestionRenderer key={question.id} question={question} index={questionIndexForRenderer} {...{ selectedAnswers, onSelectAnswer, showAnswers }} />;
            })}
            {(() => {
              questionCounter += questionsInSection;
              return null;
            })()}
          </Fragment>
        );
      })}
    </section>
  );
};

export default TestPaper;