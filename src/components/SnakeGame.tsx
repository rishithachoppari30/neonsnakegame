import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
    setHasStarted(true);
    gameAreaRef.current?.focus();
  };

  const startGame = () => {
    if (!hasStarted) {
      resetGame();
    } else {
      setIsPaused(false);
      gameAreaRef.current?.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) return;

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x === 0) directionRef.current = { x: 1, y: 0 };
          break;
        case ' ':
        case 'Escape':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 1;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(directionRef.current);
        return newSnake;
      });
    };

    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 5) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, score, highScore, generateFood]);

  return (
    <div className="flex flex-col items-center w-full max-w-md font-mono">
      <div className="flex items-center justify-between w-full mb-4 px-4 py-2 bg-black border-4 border-[#ff00ff] shadow-[4px_4px_0px_#00ffff]">
        <div className="flex flex-col">
          <span className="text-[#00ffff] text-sm uppercase">ENTITIES_CONSUMED</span>
          <span className="text-2xl text-white">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#ff00ff] text-sm uppercase">MAX_CAPACITY</span>
          <span className="text-2xl text-white">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div 
        ref={gameAreaRef}
        className="relative bg-black border-4 border-[#00ffff] w-full aspect-square focus:outline-none focus:border-[#ff00ff] transition-colors shadow-[8px_8px_0px_#ff00ff]"
        tabIndex={0}
      >
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)`,
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        <div 
          className="relative w-full h-full"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
        >
          <div
            className="bg-[#ff00ff] animate-pulse"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
          />

          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`${isHead ? 'bg-[#ffffff]' : 'bg-[#00ffff]'}`}
                style={{
                  gridColumnStart: segment.x + 1,
                  gridRowStart: segment.y + 1,
                }}
              />
            );
          })}
        </div>

        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 p-4 text-center border-4 border-transparent">
            {gameOver ? (
              <>
                <h2 className="text-3xl text-[#ff00ff] mb-4 glitch-text" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <p className="text-[#00ffff] mb-8 text-xl">DATA_LOST: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-3 bg-black border-4 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-colors uppercase text-xl shadow-[4px_4px_0px_#ff00ff]"
                >
                  REBOOT_SEQ
                </button>
              </>
            ) : !hasStarted ? (
              <>
                <h2 className="text-3xl text-[#00ffff] mb-8 glitch-text" data-text="INIT_SNAKE.EXE">INIT_SNAKE.EXE</h2>
                <button 
                  onClick={startGame}
                  className="px-6 py-3 bg-black border-4 border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-colors uppercase text-xl shadow-[4px_4px_0px_#00ffff]"
                >
                  EXECUTE
                </button>
              </>
            ) : isPaused ? (
              <>
                <h2 className="text-3xl text-white mb-8 glitch-text" data-text="HALTED">HALTED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-3 bg-black border-4 border-white text-white hover:bg-white hover:text-black transition-colors uppercase text-xl shadow-[4px_4px_0px_#00ffff]"
                >
                  RESUME_OP
                </button>
              </>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
