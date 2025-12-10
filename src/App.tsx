import { useState } from "react";
import { questions } from "./questions";
import "./App.css";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const progressPercent = ((currentIndex + (isFinished ? 1 : 0)) / questions.length) * 100;

  function handleAnswer(optionIndex) {
    if (optionIndex === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }

    const nextIndex = currentIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentIndex(nextIndex);
    } else {
      setIsFinished(true);
    }
  }

  function restartQuiz() {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
  }

  if (isFinished) {
    return (
      <div className="app-wrapper">
        <div className="app-container">
          <div className="app-header">
            <h1 className="app-title">DevQuiz - Resultado</h1>
            <p className="app-subtitle">
              Fundamentos da Programação Web
            </p>
          </div>

          <div className="result-box">
            <p className="result-text">
              Você acertou {score} de {questions.length} perguntas.
            </p>
            <button className="restart-button" onClick={restartQuiz}>
              Reiniciar quiz
            </button>
          </div>

          <p className="app-footer">Desenvolvido na aula de React + Vite</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Cabeçalho */}
        <div className="app-header">
          <h1 className="app-title">DevQuiz - Fundamentos da Web</h1>
          <p className="app-subtitle">
            Pergunta {currentIndex + 1} de {questions.length}
          </p>

          {/* Progresso */}
          <div className="progress-line">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="progress-bar">
            <span>Acertos: {score}</span>
            <span>Progresso: {Math.round(progressPercent)}%</span>
          </div>
        </div>

        {/* Pergunta */}
        <div className="question-box">
          <p className="question-text">{currentQuestion.question}</p>

          {/* Opções em Grid */}
          <div className="options-grid">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                className="option-button"
                onClick={() => handleAnswer(index)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <p className="app-footer">Desenvolvido na aula de React + Vite</p>
      </div>
    </div>
  );
}

export default App;