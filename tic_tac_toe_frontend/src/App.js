import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const PLAYERS = {
  X: "X",
  O: "O",
};

const LINES = [
  // rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // cols
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // diagonals
  [0, 4, 8],
  [2, 4, 6],
];

// PUBLIC_INTERFACE
function App() {
  /** Root application component rendering the Tic Tac Toe game UI. */
  const [theme] = useState("light"); // app is specified as light theme; keep for CSS theme vars.
  const [squares, setSquares] = useState(() => Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  // Apply theme to the document (template supports data-theme switching).
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const currentPlayer = xIsNext ? PLAYERS.X : PLAYERS.O;

  const { winner, winningLine, isDraw } = useMemo(() => {
    for (const [a, b, c] of LINES) {
      const v = squares[a];
      if (v && v === squares[b] && v === squares[c]) {
        return { winner: v, winningLine: [a, b, c], isDraw: false };
      }
    }
    const filled = squares.every((s) => s !== null);
    return { winner: null, winningLine: null, isDraw: filled, };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [squares]);

  const gameOver = Boolean(winner) || isDraw;

  const statusText = useMemo(() => {
    if (winner) return `Winner: ${winner}`;
    if (isDraw) return "It's a draw!";
    return `Next turn: ${currentPlayer}`;
  }, [winner, isDraw, currentPlayer]);

  // PUBLIC_INTERFACE
  function handleSquareClick(index) {
    /** Handle user clicking a square; places mark if legal and game not over. */
    if (gameOver) return;
    if (squares[index] !== null) return;

    setSquares((prev) => {
      const next = prev.slice();
      next[index] = currentPlayer;
      return next;
    });
    setXIsNext((prev) => !prev);
  }

  // PUBLIC_INTERFACE
  function restartGame() {
    /** Reset the game to the initial state. */
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="App">
      <main className="ttt-page">
        <section className="ttt-card" aria-label="Tic Tac Toe">
          <header className="ttt-header">
            <div className="ttt-title-wrap">
              <h1 className="ttt-title">Tic Tac Toe</h1>
              <p className="ttt-subtitle">Local two-player classic (X vs O)</p>
            </div>

            <div className="ttt-badges" aria-label="Game info">
              <span className="badge" aria-label="Board size">
                3×3
              </span>
              <span
                className={`badge badge-accent ${xIsNext ? "badge-x" : "badge-o"}`}
                aria-label="Current player badge"
              >
                {winner ? `Winner ${winner}` : `Turn ${currentPlayer}`}
              </span>
            </div>
          </header>

          <div className="ttt-status" role="status" aria-live="polite">
            {statusText}
          </div>

          <div className="ttt-board" role="grid" aria-label="Game board">
            {squares.map((value, idx) => {
              const isWinningSquare = winningLine?.includes(idx);
              const isDisabled = gameOver || value !== null;

              return (
                <button
                  key={idx}
                  type="button"
                  className={[
                    "ttt-square",
                    value ? `ttt-square--${value.toLowerCase()}` : "",
                    isWinningSquare ? "ttt-square--win" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => handleSquareClick(idx)}
                  disabled={isDisabled}
                  role="gridcell"
                  aria-label={`Square ${idx + 1}${value ? `: ${value}` : ""}`}
                >
                  <span className="ttt-square-value" aria-hidden="true">
                    {value}
                  </span>
                </button>
              );
            })}
          </div>

          <footer className="ttt-footer">
            <button
              type="button"
              className="ttt-btn"
              onClick={restartGame}
              aria-label="Restart game"
            >
              Restart
            </button>

            <div className="ttt-hint" aria-label="Hint">
              Tip: Click an empty square to place your mark.
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
