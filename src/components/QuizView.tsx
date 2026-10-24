import React, { useState } from 'react';
import { HEART_QUIZ_QUESTIONS } from '../data/quizData';
import { NavTab } from '../types';
import { 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  Award, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  BookOpen, 
  Sparkles,
  HelpCircle,
  Clock,
  Zap
} from 'lucide-react';

interface QuizViewProps {
  onNavigate: (tab: NavTab) => void;
  onQuizComplete?: (score: number, total: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ onNavigate, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);

  const questions = HEART_QUIZ_QUESTIONS;
  const currentQ = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    let calculatedScore = 0;
    questions.forEach((q, idx) => {
      const selected = selectedAnswers[idx];
      if (selected !== undefined && q.options[selected]?.isCorrect) {
        calculatedScore += 1;
      }
    });
    if (onQuizComplete) {
      onQuizComplete(calculatedScore, totalQuestions);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentQuestionIndex(0);
  };

  // Score Calculation
  const score = Object.entries(selectedAnswers).reduce((acc, [qIdx, optIdx]) => {
    const q = questions[Number(qIdx)];
    if (q && q.options[optIdx]?.isCorrect) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const answeredCount = Object.keys(selectedAnswers).length;
  const currentSelectedOption = selectedAnswers[currentQuestionIndex];
  const isCurrentAnswered = currentSelectedOption !== undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Quiz Header */}
      <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-2xl p-6 shadow-md mb-6 border border-teal-500/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-400/30">
              Formative Science Assessment • Grades 7–9
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 flex items-center gap-2">
              <Award className="w-7 h-7 text-amber-400" />
              Human Heart Anatomy & Blood Flow Quiz
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              Test your understanding of the four chambers, valves, and systemic versus pulmonary circulation.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setInstantFeedback(!instantFeedback)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                instantFeedback
                  ? 'bg-teal-500 text-white border-teal-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              Instant Feedback: {instantFeedback ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        {!isSubmitted && (
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5 font-medium">
              <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
              <span>{answeredCount} of {totalQuestions} Answered</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-teal-400 to-emerald-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* When Quiz is Submitted: Show Results Screen */}
      {isSubmitted ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-50 to-emerald-100 border-2 border-emerald-300 flex items-center justify-center mb-4">
            <Award className="w-10 h-10 text-emerald-600" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Quiz Completed!
          </h2>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl font-black text-teal-600">{score}</span>
            <span className="text-2xl font-bold text-slate-400">/ {totalQuestions}</span>
          </div>

          <p className="text-sm font-semibold text-slate-600 mt-1">
            Score: {Math.round((score / totalQuestions) * 100)}%
          </p>

          {/* Achievement Badge Feedback */}
          <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-lg w-full text-center">
            {score === 5 && (
              <div>
                <span className="text-sm font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" /> Master Cardiologist Badge 🏆
                </span>
                <p className="text-xs text-slate-600 mt-1">
                  Outstanding work! You answered every question correctly and demonstrate total mastery of the human circulatory system!
                </p>
              </div>
            )}
            {score === 4 && (
              <div>
                <span className="text-sm font-bold text-teal-700 flex items-center justify-center gap-1.5">
                  <Award className="w-4 h-4 text-teal-600" /> Senior Anatomist Badge 🌟
                </span>
                <p className="text-xs text-slate-600 mt-1">
                  Great job! You have a solid grasp of cardiac mechanics and blood flow paths. Review your single mistake below.
                </p>
              </div>
            )}
            {score === 3 && (
              <div>
                <span className="text-sm font-bold text-amber-700 flex items-center justify-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-600" /> Junior Biologist Badge 🔬
                </span>
                <p className="text-xs text-slate-600 mt-1">
                  Good effort! Remember the difference between pulmonary arteries and pulmonary veins.
                </p>
              </div>
            )}
            {score < 3 && (
              <div>
                <span className="text-sm font-bold text-indigo-700 flex items-center justify-center gap-1.5">
                  <Zap className="w-4 h-4 text-indigo-600" /> Heart Explorer 💡
                </span>
                <p className="text-xs text-slate-600 mt-1">
                  Nice attempt! Science is all about exploring. Revisit the interactive heart lab to trace the 6-step blood journey.
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleRetake}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Retake Quiz
            </button>
            <button
              onClick={() => onNavigate('heart-lab')}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-all flex items-center gap-2 border border-slate-300"
            >
              <BookOpen className="w-4 h-4" /> Return to Heart Lab
            </button>
            <button
              onClick={() => onNavigate('ai-mentor')}
              className="px-5 py-2.5 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-sm rounded-xl transition-all flex items-center gap-2 border border-sky-300"
            >
              <Sparkles className="w-4 h-4 text-sky-600" /> Ask AI Mentor About Mistakes
            </button>
          </div>

          {/* Detailed Question Review Breakdown */}
          <div className="mt-10 w-full text-left">
            <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-teal-600" />
              Detailed Answers & Mistakes Breakdown
            </h3>

            <div className="space-y-6">
              {questions.map((q, idx) => {
                const userChoice = selectedAnswers[idx];
                const isCorrect = userChoice !== undefined && q.options[userChoice]?.isCorrect;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border ${
                      isCorrect ? 'bg-emerald-50/40 border-emerald-200' : 'bg-rose-50/40 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">
                        {idx + 1}. {q.question}
                      </h4>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 shrink-0 ${
                          isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {isCorrect ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {isCorrect ? 'Correct' : 'Needs Review'}
                      </span>
                    </div>

                    {/* Options summary */}
                    <div className="mt-3 space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const wasChosen = userChoice === optIdx;
                        return (
                          <div
                            key={optIdx}
                            className={`p-2.5 rounded-lg text-xs flex items-start justify-between ${
                              opt.isCorrect
                                ? 'bg-emerald-100/90 text-emerald-900 font-semibold border border-emerald-300'
                                : wasChosen
                                ? 'bg-rose-100 text-rose-900 font-medium border border-rose-300'
                                : 'bg-white/70 text-slate-600'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {opt.isCorrect && <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />}
                              {!opt.isCorrect && wasChosen && <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />}
                              <span>{opt.text}</span>
                            </span>
                            {wasChosen && (
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                (Your choice)
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanatory note */}
                    <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-700">
                      <span className="font-bold text-slate-900 block mb-0.5">
                        Scientific Explanation:
                      </span>
                      {q.options.find((o) => o.isCorrect)?.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Active Question Card */
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              {currentQ.conceptCategory} • {currentQ.difficulty}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-4 leading-relaxed">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="mt-6 space-y-3">
            {currentQ.options.map((opt, optIdx) => {
              const isSelected = currentSelectedOption === optIdx;
              const showResult = instantFeedback && isCurrentAnswered;

              let optionStyle = 'border-slate-200 hover:border-teal-400 hover:bg-slate-50/70 text-slate-800';
              if (showResult) {
                if (opt.isCorrect) {
                  optionStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                } else if (isSelected && !opt.isCorrect) {
                  optionStyle = 'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                } else {
                  optionStyle = 'opacity-60 border-slate-200 text-slate-500';
                }
              } else if (isSelected) {
                optionStyle = 'bg-teal-50 border-teal-600 text-teal-900 font-semibold ring-1 ring-teal-600';
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full p-4 rounded-xl text-left text-sm transition-all border flex items-center justify-between gap-3 ${optionStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        showResult && opt.isCorrect
                          ? 'bg-emerald-600 text-white'
                          : showResult && isSelected && !opt.isCorrect
                          ? 'bg-rose-600 text-white'
                          : isSelected
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{opt.text}</span>
                  </div>

                  {showResult && opt.isCorrect && (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {showResult && isSelected && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Explanation Box */}
          {instantFeedback && isCurrentAnswered && (
            <div
              className={`mt-6 p-4 rounded-xl border text-xs leading-relaxed ${
                currentQ.options[currentSelectedOption]?.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="font-bold mb-1 flex items-center gap-1.5">
                {currentQ.options[currentSelectedOption]?.isCorrect ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Correct! Here is why:
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    Not quite. Let's learn why:
                  </>
                )}
              </div>
              <p>{currentQ.options[currentSelectedOption]?.explanation}</p>
            </div>
          )}

          {/* Stepper Navigation Controls */}
          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                currentQuestionIndex === 0
                  ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous Question
            </button>

            <div className="flex items-center gap-2">
              {currentQuestionIndex < totalQuestions - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={!isCurrentAnswered}
                  className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all ${
                    !isCurrentAnswered
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
                >
                  Next Question <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={!isCurrentAnswered}
                  className={`px-6 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
                    !isCurrentAnswered
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  Complete & Calculate Score <Check className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
