import React, { useState } from 'react';
import { scrapingLessons, challengeQuizzes } from '../lessonData';
import { ScrapingLesson, QuizQuestion } from '../types';
import { BookOpen, Award, CheckCircle, HelpCircle, ArrowRight, Lightbulb, GraduationCap } from 'lucide-react';

export default function LessonsManager() {
  const [activeLesson, setActiveLesson] = useState<ScrapingLesson>(scrapingLessons[0]);
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  // Lesson actions
  const selectLesson = (lesson: ScrapingLesson) => {
    setActiveLesson(lesson);
  };

  // Quiz actions
  const activeQuiz: QuizQuestion = challengeQuizzes[currentQuizIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswered) return;

    setIsAnswered(true);
    if (selectedOption === activeQuiz.correctOptionIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);

    if (currentQuizIdx < challengeQuizzes.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setQuizScore(0);
    setQuizCompleted(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT PANEL: Scraping Lessons List */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-sm tracking-wide">ACADEMIC LEARNING COURSE SYLLABUS</h3>
          </div>

          {/* Staggered lessons layout list selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {scrapingLessons.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => selectLesson(lesson)}
                className={`text-left p-3.5 rounded-lg border transition-all duration-200 cursor-pointer ${
                  activeLesson.id === lesson.id
                    ? 'bg-white/5 border-white/10 text-white shadow-lg'
                    : 'bg-transparent hover:bg-white/5 border-white/5 text-zinc-400'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] uppercase tracking-wider bg-white/5 text-zinc-400 font-mono px-2 py-0.5 rounded">
                    {lesson.category}
                  </span>
                  <span className="text-[10px] text-indigo-400 font-mono">{lesson.duration}</span>
                </div>
                <h4 className="font-bold text-white text-xs mt-2 leading-snug group-hover:text-indigo-400">
                  {lesson.title}
                </h4>
                <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">
                  {lesson.shortDesc}
                </p>
              </button>
            ))}
          </div>

          {/* Active lesson content viewer */}
          <div className="border-t border-white/5 pt-5 mt-4">
            <h2 className="text-xl font-bold text-white tracking-tight mb-2">
              {activeLesson.title}
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] uppercase font-bold text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                Category: {activeLesson.category}
              </span>
              <span className="text-[10px] font-mono text-indigo-400">Length: {activeLesson.duration}</span>
            </div>

            {/* Custom markdown interpreter layout */}
            <div className="text-xs text-zinc-300 leading-relaxed space-y-4 font-sans prose prose-invert overflow-auto max-h-[480px] bg-[#050505] p-4 rounded-lg border border-white/5">
              {activeLesson.contentMarkdown.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="text-sm font-bold text-white mt-4 border-b border-white/5 pb-1 uppercase tracking-wide">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                } else if (paragraph.startsWith('####')) {
                  return (
                    <h4 key={index} className="text-xs font-bold text-white mt-3 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                      {paragraph.replace('####', '').trim()}
                    </h4>
                  );
                } else if (paragraph.startsWith('```html')) {
                  return (
                    <pre key={index} className="bg-[#050505] border border-white/5 p-3 rounded font-mono text-[11px] text-pink-300/90 overflow-x-auto leading-relaxed">
                      <code>{paragraph.replace('```html', '').replace('```', '').trim()}</code>
                    </pre>
                  );
                } else if (paragraph.startsWith('```python')) {
                  return (
                    <pre key={index} className="bg-[#050505] border border-white/5 p-3 rounded font-mono text-[11px] text-emerald-300/90 overflow-x-auto leading-relaxed">
                      <code>{paragraph.replace('```python', '').replace('```', '').trim()}</code>
                    </pre>
                  );
                } else if (paragraph.startsWith('- ')) {
                  return (
                    <ul key={index} className="list-disc pl-5 space-y-1.5 text-zinc-300 my-2">
                      {paragraph.split('\n').map((li, lIdx) => (
                        <li key={lIdx}>{li.replace('- ', '').trim()}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={index} className="leading-relaxed">{paragraph}</p>;
              })}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Selector Interactive CSS Selector Quiz */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
            <Award className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-sm tracking-wide">INTERACTIVE CSS SELECTOR QUIZ</h3>
          </div>

          {!quizCompleted ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                <span>QUESTION {currentQuizIdx + 1} OF {challengeQuizzes.length}</span>
                <span className="text-emerald-400 font-bold">SCORE: {quizScore} pts</span>
              </div>

              {/* Quiz content title */}
              <div className="space-y-1">
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2.5 py-0.5 rounded font-mono font-bold border border-indigo-500/20">
                  {activeQuiz.module}
                </span>
                <h4 className="font-bold text-white text-xs mt-1">{activeQuiz.title}</h4>
              </div>

              <p className="text-xs text-zinc-350 leading-relaxed bg-[#050505] p-3 rounded border border-white/5">
                {activeQuiz.scenario}
              </p>

              {/* Code viewer panel representing HTML structure sandbox */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-zinc-500 font-mono">Scraped HTML Document Snippet</label>
                <pre className="bg-[#050505] border border-white/5 p-3 rounded-lg overflow-x-auto text-[11px] font-mono text-indigo-300">
                  <code>{activeQuiz.htmlCode}</code>
                </pre>
              </div>

              {/* Question Text */}
              <p className="text-xs text-zinc-200 font-bold mt-2">
                {activeQuiz.questionText}
              </p>

              {/* Multi Options List selection layout */}
              <div className="space-y-2">
                {activeQuiz.options.map((opt, oIdx) => {
                  let borderClass = 'border-white/5 bg-[#050505] hover:bg-white/5 text-zinc-300';
                  let prefixIcon = '⚫';

                  if (selectedOption === oIdx) {
                    borderClass = 'border-indigo-500/40 bg-indigo-500/10 text-white font-semibold';
                    prefixIcon = '🔵';
                  }

                  if (isAnswered) {
                    if (oIdx === activeQuiz.correctOptionIndex) {
                      borderClass = 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300';
                      prefixIcon = '🟢';
                    } else if (selectedOption === oIdx) {
                      borderClass = 'border-rose-500/40 bg-rose-500/10 text-rose-300';
                      prefixIcon = '🔴';
                    } else {
                      borderClass = 'border-white/5 opacity-40';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full text-left p-3 rounded-lg border text-xs font-mono transition-all flex items-center gap-2.5 cursor-pointer ${borderClass}`}
                    >
                      <span>{prefixIcon}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive buttons */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 bg-transparent hover:bg-white/5 px-3 py-1.5 rounded transition cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showHint ? 'Hide Hint' : 'Needs a Hint?'}</span>
                </button>

                {!isAnswered ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs px-4 py-2 rounded-lg transition cursor-pointer"
                  >
                    <span>Submit Choice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-lg transition cursor-pointer"
                  >
                    <span>{currentQuizIdx < challengeQuizzes.length - 1 ? 'Next Question' : 'View Core Results'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Reveal hints block drawer */}
              {showHint && !isAnswered && (
                <div className="bg-[#050505] p-3 rounded border border-white/5 text-[11px] text-amber-300 leading-relaxed font-sans">
                  💡 <strong>Professor Hint:</strong> {activeQuiz.hint}
                </div>
              )}

              {/* Answer Explanations */}
              {isAnswered && (
                <div className={`p-4 rounded-lg border text-xs leading-relaxed ${
                  selectedOption === activeQuiz.correctOptionIndex
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-zinc-350'
                    : 'bg-rose-500/5 border-rose-500/20 text-zinc-350'
                }`}>
                  <span className="font-bold flex items-center gap-1 text-white mb-1">
                    {selectedOption === activeQuiz.correctOptionIndex 
                      ? '🎉 ACCURATE EXTRACTION!' 
                      : '❌ PARSING MISMATCH'}
                  </span>
                  <p className="font-mono mt-1 text-[11px] text-zinc-350">{activeQuiz.explanation}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="py-8 text-center space-y-4 animate-fade-in">
              <div className="inline-flex p-3 bg-emerald-550/10 rounded-full border border-emerald-500/20 text-emerald-400 mb-2">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-md font-bold text-white">Congratulations, Parsing Complete!</h4>
              <p className="text-xs text-zinc-400 px-6 leading-relaxed">
                You successfully evaluated the web scraping challenges. Your final selector grade is:
              </p>
              <div className="text-3xl font-mono font-bold text-indigo-400 py-3 bg-[#050505] rounded-xl max-w-[120px] mx-auto border border-white/5">
                {quizScore} / {challengeQuizzes.length}
              </div>
              <p className="text-xs text-emerald-400 font-medium">Excellent foundation! You are ready to create bespoke scraper scripts.</p>
              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-lg transition mt-4 cursor-pointer"
              >
                <span>Retry Quiz challenges</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
