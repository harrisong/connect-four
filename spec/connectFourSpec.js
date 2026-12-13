const { ConnectFour, connectFour } = require("../connectFour");

describe("connectFour", () => {
  it("should show has winner", () => {
    connectFour.board = [
      [2, 0, 0, 0, 0, 0, 0],
      [0, 2, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 0, 1, 1, 0]
    ];

    expect(connectFour.checkHasWinner()).toBe(1);
  });
});

describe("playable rounds", () => {
  let game;

  beforeEach(() => {
    game = new ConnectFour(6, 7);
  });

  it("drops discs to the lowest available row and rejects a full column", () => {
    expect(game.setPlayer(0, 0, 1)).toBe(true);
    expect(game.board[5][0]).toBe(1);
    expect(game.setPlayer(0, 0, 2)).toBe(true);
    expect(game.board[4][0]).toBe(2);
    for (let move = 2; move < 6; move++) game.setPlayer(0, 0, move % 2 + 1);
    const board = JSON.stringify(game.board);
    expect(game.setPlayer(0, 0, 1)).toBe(false);
    expect(JSON.stringify(game.board)).toBe(board);
  });

  it("ignores invalid columns and players without changing the board", () => {
    const board = JSON.stringify(game.board);
    for (const column of [-1, 7, 0.5, NaN]) expect(game.setPlayer(0, column, 1)).toBe(false);
    for (const player of [null, 0, 3, "1"]) expect(game.setPlayer(0, 0, player)).toBe(false);
    expect(JSON.stringify(game.board)).toBe(board);
  });

  it("ends a vertical win and starts an independent fresh round", () => {
    [0, 1, 0, 1, 0, 1, 0].forEach((column, move) => {
      expect(game.setPlayer(0, column, move % 2 + 1)).toBe(true);
    });
    expect(game.checkHasWinner()).toBe(1);
    expect(game.isDraw()).toBe(false);
    const finished = JSON.stringify(game.board);
    expect(game.setPlayer(0, 2, 2)).toBe(false);
    expect(JSON.stringify(game.board)).toBe(finished);
    game.reset();
    expect(game.board.every(row => row.every(player => player === 0))).toBe(true);
    expect(game.checkHasWinner()).toBe(false);
    expect(game.setPlayer(0, 0, 1)).toBe(true);
    expect(new ConnectFour(6, 7).board[5][0]).toBe(0);
  });

  it("recognizes horizontal wins and both diagonal directions", () => {
    for (const coordinates of [
      [[5, 0], [5, 1], [5, 2], [5, 3]],
      [[5, 0], [4, 1], [3, 2], [2, 3]],
      [[2, 0], [3, 1], [4, 2], [5, 3]]
    ]) {
      game.reset();
      coordinates.forEach(([row, column]) => { game.board[row][column] = 2; });
      expect(game.checkHasWinner()).toBe(2);
    }
  });

  it("recognizes a full-board draw without declaring a premature draw", () => {
    expect(game.isDraw()).toBe(false);
    game.board = [
      [1, 1, 2, 2, 1, 1, 2],
      [2, 2, 1, 1, 2, 2, 1],
      [1, 1, 2, 2, 1, 1, 2],
      [2, 2, 1, 1, 2, 2, 1],
      [1, 1, 2, 2, 1, 1, 2],
      [2, 2, 1, 1, 2, 2, 1]
    ];
    expect(game.checkHasWinner()).toBe(false);
    expect(game.isDraw()).toBe(true);
    game.board[0][0] = 0;
    expect(game.isDraw()).toBe(false);
  });
});
