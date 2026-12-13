import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import * as Progress from "@radix-ui/react-progress";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Instagram, RotateCcw, Sparkles } from "lucide-react";
import { brand } from "@/config/brand";
import { shareWithBestieUrl, socialUrl } from "@/config/links";
import { quizQuestions } from "@/data/quiz";
import { vibes } from "@/data/vibes";
import type { Vibe, VibeId } from "@/data/types";
import { useToast } from "./ToastProvider";

const confettiColors = ["#ed4d8a", "#b89cf4", "#f6c95c", "#91c9a6", "#f38d70", "#fff0a5"];
const quizStorageKey = `${brand.name.toLowerCase()}-quiz-result`;

function readRememberedResult() {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(quizStorageKey) ?? "null");
    if (!stored || typeof stored !== "object" || !("primary" in stored) || !("secondary" in stored)) return null;
    const primary = vibes.find((vibe) => vibe.id === stored.primary);
    const secondary = vibes.find((vibe) => vibe.id === stored.secondary);
    return primary && secondary ? { primary, secondary } : null;
  } catch {
    return null;
  }
}

function ConfettiBurst() {
  return <div className="confetti-burst" aria-hidden="true">{Array.from({ length: 28 }, (_, index) => <i key={index} style={{ left: `${(index * 37) % 100}%`, background: confettiColors[index % confettiColors.length], animationDelay: `${(index % 8) * .055}s`, rotate: `${(index * 43) % 360}deg` } as CSSProperties} />)}</div>;
}

function getResult(answerIds: VibeId[]) {
  const counts = new Map<VibeId, number>();
  answerIds.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
  const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1] || answerIds.indexOf(a[0]) - answerIds.indexOf(b[0]));
  const primary = vibes.find((vibe) => vibe.id === ranked[0]?.[0]) ?? vibes[0];
  const secondary = vibes.find((vibe) => vibe.id === ranked[1]?.[0]) ?? vibes.find((vibe) => vibe.id !== primary.id) ?? vibes[1];
  return { primary, secondary };
}

function QuizResult({ primary, secondary, onReset, showConfetti }: { primary: Vibe; secondary: Vibe; onReset: () => void; showConfetti: boolean }) {
  const { notify } = useToast();
  const resultText = `I’m a ${primary.name} x ${secondary.name} ${primary.emoji} — my style mood is sorted with ${brand.name}!`;
  const resultUrl = shareWithBestieUrl(resultText);

  const shareToInstagram = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (typeof navigator.share === "function") {
      event.preventDefault();
      try {
        await navigator.share({ title: `${brand.name} style match`, text: resultText, url: window.location.href });
        notify("Pick Instagram in your share menu ✨");
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") notify("Your result is ready to share 💌");
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(resultText);
      notify("Caption copied! Add it to your Instagram story 💖");
    } catch {
      notify("Screenshot your style card and share it with your bestie ✨");
    }
  };

  return (
    <motion.div className="quiz-result" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      {showConfetti && <ConfettiBurst />}
      <div className="quiz-result-top"><span className="result-sparkle" aria-hidden="true">✦</span><p>YOUR STYLE MATCH IS</p><span className="result-sparkle" aria-hidden="true">✦</span></div>
      <div className="quiz-result-card">
        <span className="quiz-result-emoji" aria-hidden="true">{primary.emoji}</span>
        <h3>{primary.name} <em>x</em> {secondary.name}</h3>
        <p>{primary.shortDescription} {secondary.shortDescription}</p>
        <div className="quiz-result-tags"><span>{primary.keyItems[0]}</span><span>{secondary.jewelleryIdeas[0]}</span><span>{primary.accessoryIdeas[0]}</span></div>
        <span className="quiz-result-brand">{brand.name.toUpperCase()} <span>✦</span> FIND YOUR VIBE</span>
      </div>
      <div className="quiz-share-buttons">
        <a className="quiz-share-button quiz-share-button--whatsapp" href={resultUrl} target="_blank" rel="noopener noreferrer sponsored" onClick={() => notify("Opening WhatsApp to share your style match 💌")}><span aria-hidden="true">💬</span> WhatsApp</a>
        <a className="quiz-share-button quiz-share-button--instagram" href={socialUrl("instagram")} target="_blank" rel="noopener noreferrer sponsored" onClick={shareToInstagram}><Instagram size={17} aria-hidden="true" /> Instagram</a>
      </div>
      <button className="quiz-retake" type="button" onClick={onReset}><RotateCcw size={14} /> Retake the quiz</button>
    </motion.div>
  );
}

export function StyleQuiz() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<VibeId[]>([]);
  const [result, setResult] = useState<{ primary: Vibe; secondary: Vibe } | null>(readRememberedResult);
  const [showConfetti, setShowConfetti] = useState(false);
  const reduceMotion = useReducedMotion();
  const currentQuestion = quizQuestions[questionIndex];
  const answerCount = answers.length;
  const progress = result ? 100 : started ? Math.round((answerCount / quizQuestions.length) * 100) : 0;

  useEffect(() => {
    if (result) window.localStorage.setItem(quizStorageKey, JSON.stringify({ primary: result.primary.id, secondary: result.secondary.id }));
    else window.localStorage.removeItem(quizStorageKey);
  }, [result]);

  const reset = () => { setStarted(false); setQuestionIndex(0); setAnswers([]); setResult(null); setShowConfetti(false); };
  const chooseAnswer = (vibeId: VibeId) => {
    const nextAnswers = [...answers.slice(0, questionIndex), vibeId];
    setAnswers(nextAnswers);
    if (questionIndex === quizQuestions.length - 1) {
      setResult(getResult(nextAnswers));
      setShowConfetti(true);
      return;
    }
    setQuestionIndex((index) => index + 1);
  };

  return (
    <section className="quiz-section section-block" id="style-quiz" aria-labelledby="quiz-title">
      <div className="section-heading quiz-section-heading">
        <div><p className="eyebrow-label"><Sparkles size={14} aria-hidden="true" /> THE STYLE QUIZ</p><h2 id="quiz-title">What’s your <em>fit story?</em></h2></div>
        <p className="quiz-heading-note">Five quick picks. One very you kind of mood.</p>
      </div>
      <div className="quiz-panel">
        <div className="quiz-intro">
          <span className="quiz-intro-art" aria-hidden="true"><span>✦</span><span>💌</span><span>✧</span></span>
          <p className="quiz-kicker">A TINY STYLE CHECK-IN</p>
          <h3>Let’s find your<br /><em>main character</em> fit.</h3>
          <p className="quiz-intro-copy">No wrong answers. Just a mood board that gets you.</p>
          <div className="quiz-mini-proof"><span>01</span><span>five taps</span><span>✦</span><span>your vibe</span></div>
        </div>
        <div className="quiz-interactive" aria-live="polite">
          {!started && !result && <div className="quiz-start-card"><span className="quiz-start-emoji" aria-hidden="true">🪄</span><p>Ready for a little outfit clarity?</p><button className="button-primary" type="button" onClick={() => setStarted(true)}>Find my fit <ArrowRight size={17} /></button></div>}
          {started && !result && currentQuestion && <div className="quiz-question-flow">
            <div className="quiz-progress-head"><span>QUESTION {questionIndex + 1} <i>/ {quizQuestions.length}</i></span><span>{progress}%</span></div>
            <Progress.Root className="quiz-progress" value={progress} aria-label={`Quiz progress: ${progress}%`}><Progress.Indicator className="quiz-progress-indicator" style={{ width: `${progress}%` }} /></Progress.Root>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={currentQuestion.id} className="quiz-question" initial={reduceMotion ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -12 }} transition={{ duration: .18 }}>
                <h3>{currentQuestion.prompt}</h3>
                <div className="quiz-answer-grid">{currentQuestion.answers.map((answer) => <button className="quiz-answer" key={answer.label} type="button" onClick={() => chooseAnswer(answer.vibeId)}><span aria-hidden="true">{answer.emoji}</span>{answer.label}<ArrowRight size={14} aria-hidden="true" /></button>)}</div>
              </motion.div>
            </AnimatePresence>
            <div className="quiz-step-footer">{questionIndex > 0 ? <button type="button" onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))}><ArrowLeft size={14} /> Back</button> : <span>Go with your first instinct ✨</span>}<span>{answerCount} of {quizQuestions.length} answered</span></div>
          </div>}
          {result && <QuizResult primary={result.primary} secondary={result.secondary} onReset={reset} showConfetti={showConfetti} />}
        </div>
      </div>
    </section>
  );
}
