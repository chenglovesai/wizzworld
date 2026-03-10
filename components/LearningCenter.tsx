'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import type { Lesson, LessonQuestion } from '@/types/game';
import { IconLearn, IconTrophy, IconStar, IconLock, IconWealth, IconHappiness, IconKnowledge, IconThumbsUp, IconSad, LESSON_ICONS } from './Icons';

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; light: string }> = {
  basics:    { bg: '#E8F5E9', border: '#66BB6A', text: '#2E7D32', light: '#C8E6C9' },
  investing: { bg: '#E8EAF6', border: '#5C6BC0', text: '#3949AB', light: '#C5CAE9' },
  banking:   { bg: '#FFFDE7', border: '#FFC107', text: '#F9A825', light: '#FFF9C4' },
  tax:       { bg: '#FFEBEE', border: '#E53935', text: '#C62828', light: '#FFCDD2' },
  advanced:  { bg: '#F3E5F5', border: '#AB47BC', text: '#7B1FA2', light: '#E1BEE7' },
};

const CAT_LABELS: Record<string, string> = {
  basics: 'Basics', investing: 'Investing', banking: 'Banking', tax: 'Tax', advanced: 'Advanced',
};

export default function LearningCenter() {
  const { lessons, completeLesson } = useGameStore();
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [quizState, setQuizState] = useState<{
    questionIndex: number; selectedAnswer: number | null; answered: boolean;
    correct: number; total: number; finished: boolean;
  } | null>(null);

  const completedCount = lessons.filter(l => l.completed).length;
  const totalStars = lessons.reduce((s, l) => s + l.stars, 0);
  const maxStars = lessons.length * 3;

  const startQuiz = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setQuizState({ questionIndex: 0, selectedAnswer: null, answered: false, correct: 0, total: lesson.questions.length, finished: false });
  };
  const selectAnswer = (index: number) => {
    if (!quizState || quizState.answered) return;
    setQuizState({ ...quizState, selectedAnswer: index, answered: true });
  };
  const nextQuestion = () => {
    if (!quizState || !activeLesson) return;
    const wasCorrect = quizState.selectedAnswer === activeLesson.questions[quizState.questionIndex].correctAnswer;
    const newCorrect = quizState.correct + (wasCorrect ? 1 : 0);
    const nextIdx = quizState.questionIndex + 1;
    if (nextIdx >= quizState.total) {
      const stars = newCorrect === quizState.total ? 3 : newCorrect >= quizState.total * 0.66 ? 2 : newCorrect >= 1 ? 1 : 0;
      setQuizState({ ...quizState, correct: newCorrect, finished: true });
      if (!activeLesson.completed && stars > 0) completeLesson(activeLesson.id, stars);
    } else {
      setQuizState({ ...quizState, questionIndex: nextIdx, selectedAnswer: null, answered: false, correct: newCorrect });
    }
  };
  const closeQuiz = () => { setActiveLesson(null); setQuizState(null); };

  const categories = ['basics', 'investing', 'banking', 'tax', 'advanced'];

  // Quiz Result
  if (activeLesson && quizState?.finished) {
    const stars = quizState.correct === quizState.total ? 3 : quizState.correct >= quizState.total * 0.66 ? 2 : quizState.correct >= 1 ? 1 : 0;
    return (
      <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}>
        <div className="panel animate-bounce-in" style={{ padding: '40px', maxWidth: '460px', width: '100%', margin: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '56px', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
            {stars === 3 ? <IconTrophy size={56} style={{ color: '#F9A825' }} /> : stars === 2 ? <IconStar size={56} style={{ color: '#FFD700' }} /> : stars === 1 ? <IconThumbsUp size={56} style={{ color: '#4169E1' }} /> : <IconSad size={56} style={{ color: '#9E9E9E' }} />}
          </div>
          <h2 className="font-display" style={{ fontSize: '24px', fontWeight: 700, color: '#2D2D2D', marginBottom: '8px' }}>
            {stars === 3 ? 'Perfect Score!' : stars === 2 ? 'Great Job!' : stars === 1 ? 'Nice Try!' : 'Keep Practicing!'}
          </h2>
          <p style={{ color: '#757575', marginBottom: '16px', fontSize: '15px' }}>{quizState.correct} / {quizState.total} correct</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
            {[1, 2, 3].map(s => <IconStar key={s} size={36} style={{ color: s <= stars ? '#FFD700' : '#E0E0E0', opacity: s <= stars ? 1 : 0.3 }} />)}
          </div>
          {stars > 0 && !activeLesson.completed && (
            <div style={{ background: '#E8F5E9', border: '1px solid #C8E6C9', borderRadius: '14px', padding: '12px', marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', color: '#2E7D32', fontWeight: 700 }}>Rewards Earned!</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '6px', fontSize: '13px' }}>
                {activeLesson.knowledgeReward > 0 && <span style={{ color: '#7B1FA2', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconKnowledge size={14} />+{Math.round(activeLesson.knowledgeReward * stars / 3)}%</span>}
                {activeLesson.wealthReward > 0 && <span style={{ color: '#2E7D32', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconWealth size={14} />+${Math.round(activeLesson.wealthReward * stars / 3)}</span>}
                {activeLesson.happinessReward > 0 && <span style={{ color: '#F9A825', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconHappiness size={14} />+{activeLesson.happinessReward}%</span>}
              </div>
            </div>
          )}
          <button type="button" onClick={closeQuiz} className="btn-primary" style={{ width: '100%' }}>Continue</button>
        </div>
      </div>
    );
  }

  // Quiz Question
  if (activeLesson && quizState && !quizState.finished) {
    const q = activeLesson.questions[quizState.questionIndex];
    const isCorrect = quizState.selectedAnswer === q.correctAnswer;
    return (
      <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}>
        <div className="panel animate-slide-up" style={{ padding: '28px', maxWidth: '560px', width: '100%', margin: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', color: '#9E9E9E', fontWeight: 600 }}>{activeLesson.title}</span>
            <span style={{ fontSize: '12px', color: '#9E9E9E', fontWeight: 700 }}>{quizState.questionIndex + 1} / {quizState.total}</span>
          </div>
          <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
            {activeLesson.questions.map((_, i) => (
              <div key={i} style={{
                flex: 1, height: '6px', borderRadius: '999px',
                background: i < quizState.questionIndex ? '#32CD32' : i === quizState.questionIndex ? '#4169E1' : '#E0E0E0',
              }} />
            ))}
          </div>
          <h3 className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px', lineHeight: 1.4 }}>
            {q.question}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {q.options.map((opt, i) => {
              let bg = '#FFFFFF';
              let border = '#E0E0E0';
              let color = '#2D2D2D';
              if (quizState.answered) {
                if (i === q.correctAnswer) { bg = '#E8F5E9'; border = '#66BB6A'; color = '#2E7D32'; }
                else if (i === quizState.selectedAnswer && !isCorrect) { bg = '#FFEBEE'; border = '#E53935'; color = '#C62828'; }
              } else if (i === quizState.selectedAnswer) { bg = '#E8EAF6'; border = '#4169E1'; }
              return (
                <button key={i} type="button" onClick={() => selectAnswer(i)} disabled={quizState.answered} style={{
                  padding: '12px 14px', borderRadius: '12px', textAlign: 'left',
                  border: `2px solid ${border}`, background: bg, color,
                  cursor: quizState.answered ? 'default' : 'pointer', fontSize: '14px', fontWeight: 500, transition: 'all 0.15s ease',
                }}>
                  <span style={{ marginRight: '8px', fontWeight: 700, opacity: 0.5 }}>{String.fromCharCode(65 + i)}.</span>
                  {opt}
                  {quizState.answered && i === q.correctAnswer && <span style={{ float: 'right', fontWeight: 700 }}>✓</span>}
                  {quizState.answered && i === quizState.selectedAnswer && !isCorrect && <span style={{ float: 'right', fontWeight: 700 }}>✗</span>}
                </button>
              );
            })}
          </div>
          {quizState.answered && (
            <div style={{
              background: isCorrect ? '#E8F5E9' : '#FFEBEE',
              border: `1px solid ${isCorrect ? '#C8E6C9' : '#FFCDD2'}`,
              borderRadius: '12px', padding: '12px', marginBottom: '16px',
            }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: isCorrect ? '#2E7D32' : '#C62828', marginBottom: '4px' }}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </div>
              <p style={{ fontSize: '12px', color: '#616161', lineHeight: 1.5 }}>{q.explanation}</p>
            </div>
          )}
          <div style={{ display: 'flex', gap: '12px' }}>
            {quizState.answered ? (
              <button type="button" onClick={nextQuestion} className="btn-primary" style={{ flex: 1 }}>
                {quizState.questionIndex + 1 >= quizState.total ? 'See Results' : 'Next Question →'}
              </button>
            ) : (
              <button type="button" onClick={closeQuiz} className="btn-secondary" style={{ flex: 1 }}>Quit</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main Learning Path
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: '22px', fontWeight: 700, color: '#2D2D2D', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconLearn size={22} style={{ color: '#4169E1' }} />
            Learning Path
          </h2>
            <p style={{ fontSize: '13px', color: '#757575' }}>Master financial literacy one lesson at a time!</p>
          </div>
          <div style={{ display: 'flex', gap: '24px', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#FFD700', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <IconStar size={20} style={{ color: '#FFD700' }} />
              {totalStars}
            </div>
              <div style={{ fontSize: '10px', color: '#9E9E9E', fontWeight: 600 }}>/ {maxStars} stars</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#32CD32' }}>{completedCount}</div>
              <div style={{ fontSize: '10px', color: '#9E9E9E', fontWeight: 600 }}>/ {lessons.length} done</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '16px' }}>
          <div style={{ height: '10px', background: '#F0F0F0', borderRadius: '999px', overflow: 'hidden' }}>
            <div className="bar-knowledge" style={{ height: '100%', borderRadius: '999px', width: `${(completedCount / lessons.length) * 100}%`, transition: 'width 0.5s ease' }} />
          </div>
        </div>
      </div>

      {categories.map(cat => {
        const catLessons = lessons.filter(l => l.category === cat);
        if (catLessons.length === 0) return null;
        const colors = CAT_COLORS[cat];
        return (
          <div key={cat}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{
                padding: '4px 14px', borderRadius: '999px', fontSize: '11px', fontWeight: 800,
                background: colors.bg, border: `1px solid ${colors.light}`, color: colors.text,
                textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>{CAT_LABELS[cat]}</div>
              <div style={{ flex: 1, height: '1px', background: '#E0E0E0' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
              {catLessons.map((lesson, i) => {
                const isLocked = !lesson.unlocked;
                const isDone = lesson.completed;
                return (
                  <div key={lesson.id} style={{ display: 'flex', alignItems: 'stretch' }}>
                    <div style={{ width: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '50%', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', fontSize: '16px', zIndex: 2,
                        background: isDone ? colors.bg : isLocked ? '#F0F0F0' : '#FFFFFF',
                        border: `3px solid ${isDone ? colors.border : isLocked ? '#E0E0E0' : colors.light}`,
                        boxShadow: isDone ? `0 0 12px ${colors.light}` : 'none',
                        opacity: isLocked ? 0.4 : 1,
                      }}>
                        {isDone ? '✓' : isLocked ? <IconLock size={18} style={{ color: '#9E9E9E' }} /> : (() => {
                        const IconComp = LESSON_ICONS[lesson.icon] || IconLearn;
                        return <IconComp size={18} style={{ color: colors.text }} />;
                      })()}
                      </div>
                      {i < catLessons.length - 1 && (
                        <div style={{ width: '3px', flex: 1, minHeight: '16px', background: isDone ? colors.border : '#E0E0E0' }} />
                      )}
                    </div>
                    <button type="button" onClick={() => !isLocked && startQuiz(lesson)} disabled={isLocked} style={{
                      flex: 1, padding: '14px 16px', marginBottom: i < catLessons.length - 1 ? '4px' : '0',
                      borderRadius: '14px', textAlign: 'left',
                      border: `1px solid ${isDone ? colors.light : isLocked ? '#E0E0E0' : '#E0E0E0'}`,
                      background: isDone ? colors.bg : isLocked ? '#FAFAFA' : '#FFFFFF',
                      cursor: isLocked ? 'not-allowed' : 'pointer', transition: 'all 0.15s ease',
                      opacity: isLocked ? 0.5 : 1,
                      boxShadow: !isLocked && !isDone ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 700, color: isDone ? colors.text : isLocked ? '#BDBDBD' : '#2D2D2D' }}>
                            {lesson.title}
                          </div>
                          <div style={{ fontSize: '11px', color: '#9E9E9E', marginTop: '2px' }}>
                            {lesson.description} &middot; {lesson.questions.length} questions
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          {isDone ? (
                            [1, 2, 3].map(s => <IconStar key={s} size={14} style={{ color: s <= lesson.stars ? '#FFD700' : '#E0E0E0', opacity: s <= lesson.stars ? 1 : 0.3 }} />)
                          ) : !isLocked ? (
                            <span style={{ fontSize: '12px', color: colors.text, fontWeight: 700 }}>Start →</span>
                          ) : null}
                        </div>
                      </div>
                      {!isLocked && !isDone && (
                        <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '10px', fontWeight: 600 }}>
                          {lesson.knowledgeReward > 0 && <span style={{ color: '#9370DB', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconKnowledge size={10} />+{lesson.knowledgeReward}%</span>}
                          {lesson.wealthReward > 0 && <span style={{ color: '#32CD32', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconWealth size={10} />+${lesson.wealthReward}</span>}
                          {lesson.happinessReward > 0 && <span style={{ color: '#FFD700', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><IconHappiness size={10} />+{lesson.happinessReward}%</span>}
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
