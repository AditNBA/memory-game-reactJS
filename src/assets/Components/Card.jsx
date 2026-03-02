import React from "react";

const Card = ({ card, onClick }) => {
  return (
    <>
      <div
        className="flex items-center justify-center w-[22%]"
        onClick={() => {
          onClick(card);
        }}
      >
        <div
          className={`py-10 px-16 
        
        
        rounded-2xl  text-white font-bold  bg-[#433D8B]
        hover:shadow-lime-800
        
        text-3xl flex justify-center items-center absolute border-none ${
          card.isFlipped ? "opacity-0" : "opacity-100"
        }
        
        
        
     `}
        >
          ?
        </div>
        <div
          className={`py-10 px-13 
        ${
          card.isMatched
            ? "bg-[#1d4b2e54] border border-green-300"
            : " bg-[#1d1a3680] border border-purple-500"
        }
        
        rounded-2xl  text-white font-bold   text-3xl flex justify-center items-center ${
          card.isFlipped ? "opacity-100" : "opacity-0"
        }`}
        >
          {card.value}
        </div>
      </div>{" "}
    </>
  );
};

export default Card;
