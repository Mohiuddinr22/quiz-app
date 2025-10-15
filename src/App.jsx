import { useState } from 'react';
import Header from './components/Header';
import Quiz from './components/Quiz';

function App() {
  const [quizRunning, setQuizRunning] = useState(false);

  function handleQuiz() {
    setQuizRunning(true);
  }

  return (
    <>
      <Header />
      <main>
        {!quizRunning ? (
          <button onClick={handleQuiz} className="start">
            Start
          </button>
        ) : (
          <Quiz setQuizRunning={setQuizRunning} />
        )}
      </main>
    </>
  );
}

export default App;
