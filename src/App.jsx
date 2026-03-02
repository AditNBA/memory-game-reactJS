import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./assets/Components/Header";
import Card from "./assets/Components/Card";

const fCard = [
  "🍎",
  "🍌",
  "🍉",
  "🍑",
  "🍋",
  "🥝",
  "🍐",
  "🫐",

  "🍎",
  "🍌",
  "🍉",
  "🍑",
  "🍋",
  "🥝",
  "🍐",
  "🫐",
];

function App() {
  const [isLocked, setIsLocked] = useState(false);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const shuffleArray = (array) => {
    // Create a copy to avoid mutating the original array (best practice in React)
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      // Generate a random index from 0 to i
      const j = Math.floor(Math.random() * (i + 1));

      // Swap elements at i and j
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  };

  const initiazileGame = () => {
    const shuffled = shuffleArray(fCard);
    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setIsLocked(false);
    setCards(finalCards);
    setScore(0);
    setMoves(0);
    setMatchedCards([]);
    setFlippedCards([]);

    console.log("initialized game");
  };

  useEffect(() => {
    initiazileGame();
  }, []);

  const handleClick = (card) => {
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    // update card flipped

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });

    setCards(newCards);
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setScore((prev) => {
            return prev + 1;
          });
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);

          const newMatchedCards = cards.map((c) => {
            if (c.id === card.id || c.id === firstCard.id) {
              return { ...c, isMatched: true };
            } else {
              return c;
            }
          });

          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            })
          );
          setIsLocked(false);
          setFlippedCards([]);
        }, 500);
      } else {
        //flip card 1 and 2

        setTimeout(() => {
          const flippedbackCards = newCards.map((c) => {
            if (newFlippedCards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });

          setCards(flippedbackCards);
          setIsLocked(false);
          setFlippedCards([]);
        }, 1000);
      }
      console.log("Moves before increment:", moves);
      setMoves((prev) => {
        return prev + 1;
      });
    }
  };

  return (
    <>
      <div
        className="w-screen bg-black h-screen py-40 px-150
      
      
      
      
      
      "
      >
        <Header score={score} moves={moves} reset={initiazileGame} />

        <div className="bg-none flex flex-wrap  items-center justify-between px-2 py-1 mt-4 gap-6">
          {cards.map((card) => (
            <Card card={card} onClick={handleClick} key={card.id} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
