import * as React from "react";
import styled from "styled-components";

const Disc = styled.span`
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: ${props => ["#102c2e", "#ed805d", "#f3cc69"][props.player]};
  box-shadow: ${props => props.player ? "inset 0 -4px 0 #00000018, 0 2px 3px #00000020" : "inset 0 3px 5px #00000040"};
  pointer-events: none;

  &::after {
    content: "";
    position: absolute;
    inset: 18%;
    border: 2px solid ${props => props.player === 2 ? "#183b3a30" : "transparent"};
    border-radius: 50%;
  }
`;

export function Box({ player }) {
  return <Disc player={player} data-player={player} aria-hidden="true" />;
}
