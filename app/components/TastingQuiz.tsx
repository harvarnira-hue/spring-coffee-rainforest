"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import {
  quizQuestions,
  recommendCoffee,
  type CoffeeProfile,
} from "@/app/lib/coffee";

type TastingQuizProps = {
  readonly answerIndexes: readonly number[];
  readonly result: CoffeeProfile | null;
  readonly onAnswersChange: (answers: readonly number[]) => void;
  readonly onComplete: (profile: CoffeeProfile) => void;
  readonly onReset: () => void;
};

export function TastingQuiz({
  answerIndexes,
  result,
  onAnswersChange,
  onComplete,
  onReset,
}: TastingQuizProps) {
  const questionIndex = Math.min(answerIndexes.length, quizQuestions.length - 1);
  const question = quizQuestions[questionIndex];
  if (!question) {
    throw new Error(`Missing quiz question ${questionIndex + 1}.`);
  }

  const selectOption = (optionIndex: number) => {
    const nextAnswers = [...answerIndexes, optionIndex];
    onAnswersChange(nextAnswers);
    if (nextAnswers.length === quizQuestions.length) {
      onComplete(recommendCoffee(nextAnswers));
    }
  };

  const goBack = () => {
    if (answerIndexes.length > 0) {
      onAnswersChange(answerIndexes.slice(0, -1));
    }
  };

  return (
    <section className="quiz-section" id="quiz" aria-labelledby="quiz-title">
      <div className="quiz-shell section-reveal">
        <div className="quiz-progress" aria-label="味觉测试进度">
          {quizQuestions.map((item, index) => (
            <span
              className="quiz-progress__step"
              data-complete={index < answerIndexes.length || Boolean(result)}
              key={item.eyebrow}
            />
          ))}
        </div>

        {result ? (
          <div className="quiz-result" aria-live="polite">
            <p className="eyebrow">YOUR RAIN FOREST PROFILE</p>
            <h2 id="quiz-title">你的雨林风味是「{result.name}」</h2>
            <p>{result.description}</p>
            <div className="tag-list tag-list--center">
              {result.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <button className="secondary-button" type="button" onClick={onReset}>
              <RotateCcw size={17} />
              重新测试
            </button>
          </div>
        ) : (
          <div className="quiz-question" aria-live="polite">
            <div className="quiz-question__meta">
              <button
                className="icon-button"
                type="button"
                onClick={goBack}
                disabled={answerIndexes.length === 0}
                aria-label="返回上一题"
              >
                <ArrowLeft size={19} />
              </button>
              <span>
                {String(questionIndex + 1).padStart(2, "0")} /{" "}
                {String(quizQuestions.length).padStart(2, "0")}
              </span>
            </div>
            <p className="eyebrow">{question.eyebrow}</p>
            <h2 id="quiz-title">{question.title}</h2>
            <div className="quiz-options">
              {question.options.map((option, index) => (
                <button
                  className="quiz-option"
                  type="button"
                  key={option.label}
                  onClick={() => selectOption(index)}
                >
                  <span>{option.label}</span>
                  <small>{option.note}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
