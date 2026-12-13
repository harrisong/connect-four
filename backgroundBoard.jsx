import * as React from "react";
import styled from "styled-components";
import { Box } from "./Box";

export const BoardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: clamp(2px, 1vw, 7px);
  padding: clamp(7px, 2vw, 16px);
  border-radius: 14px;
  background: #244f50;
  border-bottom: 7px solid #183b3a;
`;

const Column = styled.button`
  display: flex;
  flex-direction: column;
  gap: clamp(5px, 1.5vw, 11px);
  min-width: 0;
  padding: 5px 3px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;

  &:hover:not([aria-disabled="true"]) { background: #ffffff15; }
  &:focus-visible { outline: 3px solid #f3cc69; outline-offset: 0; }
  &[aria-disabled="true"] { cursor: default; }
`;

export function BoardBackgroundWithColumns({ board, currentPlayerNumber, finished, onDrop, onNavigate }) {
  return (
    <BoardContainer role="group" aria-label="Connect Four board" aria-describedby="board-instructions">
      {board[0].map((_, column) => {
        const spaces = board.filter(row => row[column] === 0).length;
        const contents = board.map(row => ["empty", "red", "gold"][row[column]]).join(", ");
        return (
          <Column
            type="button"
            key={column}
            data-column={column}
            aria-disabled={finished || spaces === 0}
            aria-label={`Column ${column + 1}: ${spaces ? `drop ${currentPlayerNumber === 1 ? "red" : "gold"}; ${spaces} spaces left` : "full"}. Top to bottom: ${contents}`}
            onClick={() => onDrop(column)}
            onKeyDown={event => onNavigate(event, column)}
          >
            {board.map((row, index) => <Box key={index} player={row[column]} />)}
          </Column>
        );
      })}
    </BoardContainer>
  );
}
