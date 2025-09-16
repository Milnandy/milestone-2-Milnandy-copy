import { useState } from "react";

type Choice = "rock" | "paper" | "scissors";
type GameResult = "win" | "lose" | "draw" | null;

const choices: Choice[] = ["rock", "paper", "scissors"];

const choiceEmojis: { [key in Choice]: string } = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};

const RockPaperScissorsGame = () => {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<GameResult>(null);
  const [scores, setScores] = useState({ player: 0, computer: 0 });
  const [message, setMessage] = useState("Mulai permainan dengan memilih!");

  const handlePlayerChoice = (choice: Choice) => {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setComputerChoice(computerChoice);

    determineWinner(choice, computerChoice);
  };

  const determineWinner = (player: Choice, computer: Choice) => {
    if (player === computer) {
      setResult("draw");
      setMessage("Hasilnya Seri!");
    } else if (
      (player === "rock" && computer === "scissors") ||
      (player === "scissors" && computer === "paper") ||
      (player === "paper" && computer === "rock")
    ) {
      setResult("win");
      setMessage("Kamu Menang!");
      setScores((prev) => ({ ...prev, player: prev.player + 1 }));
    } else {
      setResult("lose");
      setMessage("Kamu Kalah!");
      setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }
  };

  const resetRound = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setMessage("Pilih lagi untuk ronde berikutnya!");
  };

  const resultStyles = {
    win: "text-green-500",
    lose: "text-red-500",
    draw: "text-yellow-500",
    default: "text-neutral-600 dark:text-neutral-300",
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold mb-4">Batu Gunting Kertas</h1>

      <div className="flex justify-around w-full max-w-md bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg shadow-md mb-6">
        <div className="text-center">
          <p className="text-xl font-semibold">Kamu</p>
          <p className="text-4xl font-bold">{scores.player}</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-semibold">Komputer</p>
          <p className="text-4xl font-bold">{scores.computer}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-md mb-6 min-h-[120px]">
        <div className="text-center">
          <p className="text-lg font-medium mb-2">Pilihanmu</p>
          <div className="text-6xl">
            {playerChoice ? choiceEmojis[playerChoice] : "?"}
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-medium mb-2">Pilihan Komputer</p>
          <div className="text-6xl">
            {computerChoice ? choiceEmojis[computerChoice] : "?"}
          </div>
        </div>
      </div>

      <div className="min-h-[60px] flex items-center justify-center">
        <h2
          className={`text-3xl font-bold transition-colors duration-300 ${
            result ? resultStyles[result] : resultStyles.default
          }`}
        >
          {message}
        </h2>
      </div>

      <div className="mt-6 w-full max-w-md">
        {result === null ? (
          <div className="flex justify-center gap-4">
            {choices.map((choice) => (
              <button
                key={choice}
                onClick={() => handlePlayerChoice(choice)}
                className="bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-700 transition-transform hover:scale-105"
                aria-label={`Pilih ${choice}`}
              >
                <span className="text-3xl">{choiceEmojis[choice]}</span>
              </button>
            ))}
          </div>
        ) : (
          <button
            onClick={resetRound}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Main Lagi
          </button>
        )}
      </div>
    </div>
  );
};

export default RockPaperScissorsGame;
