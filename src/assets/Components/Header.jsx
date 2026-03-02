import React from "react";

const Header = (props) => {
  return (
    <>
      <div className="bg-[#211832] flex flex-col justify-center items-center py-4 gap-5 rounded-2xl">
        <p className="font-bold text-3xl text-center ">
          🎮 <span className="text-white "> Memory Card Game</span>
        </p>

        <div className="flex gap-4">
          <div>
            <p className="text-center text-gray-50">
              <h1>Score :</h1>

              <p className="font-bold text-2xl">{props.score}</p>
            </p>
          </div>
          <div>
            <p className="text-center  text-gray-50">
              <h1>Moves :</h1>
              <p className="font-bold text-2xl">{props.moves}</p>
            </p>
          </div>
        </div>

        <button
          className="py-2 px-3 bg-purple-950 text-white font-bold rounded "
          onClick={props.reset}
        >
          🎮 New Game
        </button>
      </div>
    </>
  );
};

export default Header;
