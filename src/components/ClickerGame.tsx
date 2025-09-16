import { useState, useEffect } from "react";

const GAME_DURATION = 10;

const ClickerGame = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isGameActive, setIsGameActive] = useState(false);

  useEffect(() => {
    if (!isGameActive || timeLeft === 0) {
      if (isGameActive && timeLeft === 0) {
        setIsGameActive(false);
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isGameActive, timeLeft]);

  const handleStartGame = () => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setIsGameActive(true);
  };

  const handleButtonClick = () => {
    if (!isGameActive) return;
    setScore((prevScore) => prevScore + 1);
  };

  const renderGameState = () => {
    if (isGameActive) {
      return (
        <button
          onClick={handleButtonClick}
          className="w-64 h-64 bg-red-500 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-lg transition-transform duration-100 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-red-300"
        >
          Click Me!
        </button>
      );
    }

    if (!isGameActive && timeLeft === 0) {
      return (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Waktu Habis!</h2>
          <p className="text-xl mb-6">
            Skor Akhir Kamu:{" "}
            <span className="font-bold text-emerald-500 text-2xl">{score}</span>
          </p>
          <button
            onClick={handleStartGame}
            className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Main Lagi
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={handleStartGame}
        className="bg-emerald-600 text-white font-semibold py-4 px-10 rounded-lg hover:bg-emerald-700 transition-colors text-2xl"
      >
        Mulai Game
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold mb-4">Clicker Game</h1>

      <div className="flex justify-around w-full max-w-md bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg shadow-md mb-8">
        <div className="text-center">
          <p className="text-xl font-semibold">Skor</p>
          <p className="text-4xl font-bold">{score}</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-semibold">Sisa Waktu</p>
          <p className="text-4xl font-bold">{timeLeft}s</p>
        </div>
      </div>

      <div className="min-h-[256px] flex items-center justify-center">
        {renderGameState()}
      </div>
    </div>
  );
};

export default ClickerGame;
