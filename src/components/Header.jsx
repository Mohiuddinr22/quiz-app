import logo from '../assets/quiz-logo.png';

export default function Header() {
  return (
    <header>
      <img src={logo} alt="QuizLogo" />
      <h1>Quiz Game</h1>
    </header>
  );
}
