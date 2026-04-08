import { useState } from "react";

export default function App() {
  const choices = ["🪨", "📝", "✂️"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  function playgame(choice) {
    const computerchoice = choices[Math.floor(Math.random() * 3)];

    setUserChoice(choice);
    setComputerChoice(computerchoice);

    if (choice === computerchoice) {
      setResult("Draw 🤝");
    } else if (
      (choice === "🪨" && computerchoice === "✂️") ||
      (choice === "📝" && computerchoice === "🪨") ||
      (choice === "✂️" && computerchoice === "📝")
    ) {
      setResult("You Win 🎉");
      setUserScore(userScore + 1);   // increase user score
    } else {
      setResult("You Lose 😢");
      setComputerScore(computerScore + 1); // increase computer score
    }
  }

  return (
    <div>
      <h1>🪨 📝 ✂️</h1>

      <div>
        {choices.map((item) => (
          <button key={item} onClick={() => playgame(item)}>
            {item}
          </button>
        ))}
      </div>

      <h2
        style={{
          textDecoration: result === "You Lose 😢" ? "line-through" : "none",
        }}
      >
        Your Choice: {userChoice}
      </h2>

      <h2>Computer Choice: {computerChoice}</h2>

      <h2>{result}</h2>

      <h3>👤 You: {userScore}</h3>
      <h3>💻 Computer: {computerScore}</h3>
    </div>
  );
}