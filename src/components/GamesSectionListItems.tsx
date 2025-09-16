export type Game = {
  id: number;
  title: string;
  description: string;
  href: string;
  image: string;
};

export const gamesData: Game[] = [
  {
    id: 1,
    title: "Number Guessing Game",
    description: "Guessing secret number around 1 until 100.",
    href: "/components/NumberGuessingGame",
    image: "number-guessing-game.webp",
  },
  {
    id: 2,
    title: "Rock Paper Scissors",
    description: "Classic game against the computer.",
    href: "/components/RockPaperScissorsGame",
    image: "rock-paper-scissors-game.webp",
  },
  {
    id: 3,
    title: "Clicker Game",
    description: "Click as fast as you can to get the highest score.",
    href: "/components/ClickerGame",
    image: "clicker-game.webp",
  },
];

interface GamesSectionListItemsProps {
  ulClassName?: string;
  liClassName?: string;
  aClassName?: string;
}

const GamesSectionListItems = ({
  ulClassName = "",
  liClassName = "",
  aClassName = "",
}: GamesSectionListItemsProps) => {
  return (
    <ul className={ulClassName}>
      {gamesData.map((game) => (
        <li key={game.id} className={liClassName}>
          <a href={game.href} className={aClassName}>
            {game.title}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default GamesSectionListItems;
