import * as React from "react";
import { ConnectFour } from "./connectFour";
import styled from "styled-components";
import { BoardBackgroundWithColumns } from "./backgroundBoard";

const Game = styled.main`
  max-width: 620px;
  margin: 32px auto;
  padding: clamp(16px, 4vw, 32px);
  background: #fffefa;
  border: 1px solid #dce2d7;
  border-radius: 20px;
  box-shadow: 0 12px 40px #183b3a08;

  header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
  .eyebrow { margin: 0 0 8px; font-size: 10px; letter-spacing: 1.5px; font-weight: 700; color: #64746b; }
  h1 { margin: 0; font-size: clamp(28px, 6vw, 40px); letter-spacing: -1.5px; }
  .new-game { padding: 12px 16px; border: 1px solid #cdd7c9; border-radius: 8px; color: #183b3a; background: #eef0df; cursor: pointer; font-weight: 700; }
  .new-game:hover { background: #e1e6d0; }
  button:focus-visible, input:focus-visible, summary:focus-visible { outline: 3px solid #b45637; outline-offset: 3px; }
  .status { display: flex; align-items: center; gap: 10px; min-height: 48px; margin: 20px 0 8px; font-weight: 600; font-size: 14px; }
  .turn-disc { display: inline-block; width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0; border: 1px solid #183b3a20; }
  .red { background: #ed805d; }
  .gold { background: #f3cc69; }
  .instructions { margin: 0 0 18px; color: #62736a; font-size: 13px; line-height: 1.7; }
  .keyboard-hint { margin: 16px 0 24px; text-align: center; color: #62736a; font-size: 11px; line-height: 1.6; }
  details { padding-top: 20px; border-top: 1px solid #e1e5db; font-size: 13px; }
  summary { width: fit-content; cursor: pointer; color: #52685b; }
  .names { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 18px; }
  label { display: flex; flex-direction: column; gap: 8px; font-size: 12px; font-weight: 600; }
  input { width: 100%; min-width: 0; padding: 10px; border: 1px solid #cdd7c9; border-radius: 6px; background: #fff; color: #183b3a; }
  footer { margin-top: 24px; font-size: 11px; color: #62736a; text-align: center; }

  @media (max-width: 480px) { margin: 12px auto; border-radius: 14px; }
`;

export class ConnectFourBoard extends React.Component {
  constructor(props) {
    super(props);
    this.game = new ConnectFour(6, 7);
    this.state = {
      board: this.game.board,
      currentPlayerNumber: 1,
      winner: false,
      draw: false,
      names: ["Red", "Gold"],
      notice: ""
    };
    this.onDrop = this.onDrop.bind(this);
    this.onNavigate = this.onNavigate.bind(this);
    this.resetGame = this.resetGame.bind(this);
  }

  playerName(player) {
    return this.state.names[player - 1].trim() || ["Red", "Gold"][player - 1];
  }

  onDrop(column) {
    if (this.state.winner || this.state.draw) return;
    if (!this.game.setPlayer(0, column, this.state.currentPlayerNumber)) {
      this.setState({ notice: `Column ${column + 1} is full. Choose another column.` });
      return;
    }
    this.setState({
      board: this.game.board,
      currentPlayerNumber: this.state.currentPlayerNumber === 1 ? 2 : 1,
      winner: this.game.checkHasWinner(),
      draw: this.game.isDraw(),
      notice: ""
    });
  }

  onNavigate(event, column) {
    const next = { ArrowLeft: (column + 6) % 7, ArrowRight: (column + 1) % 7, Home: 0, End: 6 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.currentTarget.parentElement.querySelector(`[data-column="${next}"]`).focus();
  }

  resetGame() {
    this.game.reset();
    this.setState({ board: this.game.board, currentPlayerNumber: 1, winner: false, draw: false, notice: "" });
  }

  render() {
    const { board, currentPlayerNumber, winner, draw, notice, names } = this.state;
    const status = winner ? `${this.playerName(winner)} wins! Start a new game to play again.`
      : draw ? "It’s a draw! Start a new game to play again."
      : `${this.playerName(currentPlayerNumber)}’s turn. ${notice || "Choose a column."}`;

    return (
      <Game>
        <header>
          <div><p className="eyebrow">TWO PLAYERS / ONE DEVICE</p><h1>Connect four.</h1></div>
          <button type="button" className="new-game" onClick={this.resetGame}>New game ↻</button>
        </header>
        <p className="status" role="status" aria-live="polite" aria-atomic="true">
          {!draw && <span className={`turn-disc ${(winner || currentPlayerNumber) === 1 ? "red" : "gold"}`} aria-hidden="true" />}
          <span>{status}</span>
        </p>
        <p className="instructions" id="board-instructions">Tap or click a column to drop your disc. Take turns and connect four horizontally, vertically, or diagonally to win.</p>
        <BoardBackgroundWithColumns board={board} currentPlayerNumber={currentPlayerNumber} finished={!!winner || draw} onDrop={this.onDrop} onNavigate={this.onNavigate} />
        <p className="keyboard-hint">Keyboard: ← → to choose a column · Enter or Space to drop</p>
        <details>
          <summary>Player names (optional)</summary>
          <div className="names">
            {names.map((name, index) => (
              <label key={index}>{index === 0 ? "Red player" : "Gold player"}
                <input type="text" value={name} maxLength="24" placeholder={index === 0 ? "Red" : "Gold"} onChange={event => {
                  const updated = this.state.names.slice();
                  updated[index] = event.target.value;
                  this.setState({ names: updated });
                }} />
              </label>
            ))}
          </div>
        </details>
        <footer>A little friendly competition. No sign-in, no setup.</footer>
      </Game>
    );
  }
}
