import React from "react";
import { useState } from "react";

const generateRandomNumber = () => {
  return Math.floor(Math.random() * 100) + 1;
};

const NumberGuessingGame = () => {
  const MAX_ATTEMPTS = 5;

  const [secretNumber, setSecretNumber] = useState(generateRandomNumber());
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Mulai tebak angka antara 1 - 100!");
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [isGameOver, setIsGameOver] = useState(false);
  const [previousGuesses, setPreviousGuesses] = useState<number[]>([]);
  const [messageStatus, setMessageStatus] = useState<
    "info" | "success" | "error" | "hint"
  >("info");

  const handleRestart = () => {
    setSecretNumber(generateRandomNumber());
    setGuess("");
    setMessage("Game baru dimulai! Silakan tebak lagi.");
    setAttemptsLeft(MAX_ATTEMPTS);
    setIsGameOver(false);
    setPreviousGuesses([]);
    setMessageStatus("info");
  };

  const handleSubmitGuess = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isGameOver) return;

    const userGuess = parseInt(guess, 10);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setMessage("Masukkan angka yang valid antara 1 dan 100.");
      setMessageStatus("error");
      return;
    }

    setPreviousGuesses((prev) => [...prev, userGuess]);

    const newAttemptsLeft = attemptsLeft - 1;
    setAttemptsLeft(newAttemptsLeft);

    if (userGuess === secretNumber) {
      setMessage(`🎉 Selamat! Anda benar! Angkanya adalah ${secretNumber}.`);
      setMessageStatus("success");
      setIsGameOver(true);
      return;
    }

    if (newAttemptsLeft === 0) {
      setMessage(`💥 Anda kalah! Angka rahasianya adalah ${secretNumber}.`);
      setMessageStatus("error");
      setIsGameOver(true);
      return;
    }

    if (userGuess < secretNumber) {
      setMessage("Terlalu rendah! Coba lagi.");
    } else {
      setMessage("Terlalu tinggi! Coba lagi.");
    }
    setMessageStatus("hint");
    setGuess("");
  };

  const messageStyles = {
    info: "text-neutral-600",
    success: "text-green-600",
    error: "text-red-600",
    hint: "text-blue-600",
  };

  return (
    <div className="flex flex-col mt-10 items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">Number Guessing Game</h1>
      <p className="text-lg text-neutral-600 mb-6">
        Kamu punya{" "}
        <span className="font-bold text-emerald-500">{attemptsLeft}</span>{" "}
        kesempatan.
      </p>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <form onSubmit={handleSubmitGuess}>
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            disabled={isGameOver}
            placeholder="Masukkan tebakanmu"
            className="
                    text-black
                    placeholder:text-neutral-500
                    w-full px-4 py-2 border rounded-md text-center mb-4 
                    focus:outline-none focus:ring-2 focus:ring-emerald-500
                    "
            autoFocus
          />
          <button
            type="submit"
            disabled={isGameOver}
            className="w-full bg-emerald-600 text-white font-semibold py-2 rounded-md hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Tebak!
          </button>
        </form>

        <p
          className={`mt-6 text-xl font-medium min-h-[56px] flex items-center justify-center transition-colors duration-300 ${messageStyles[messageStatus]}`}
          aria-live="polite"
        >
          {message}
        </p>

        {isGameOver && (
          <button
            onClick={handleRestart}
            className="mt-4 w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Main Lagi
          </button>
        )}
      </div>

      {previousGuesses.length > 0 && (
        <div className="mt-6 w-full max-w-sm">
          <h3 className="text-lg font-semibold">Tebakanmu Sebelumnya:</h3>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {previousGuesses.map((pGuess, index) => (
              <span
                key={index}
                className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold"
              >
                {pGuess}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NumberGuessingGame;
