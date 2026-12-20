interface Piece {
  color: PIECE_COLOR;
  canMove(board: Board, p1: Position, p2: Position): Boolean;
}

class King implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

class Queen implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

class Rook implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

class Pawn implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

class Bishop implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

class Knight implements Piece {
  constructor(readonly color: PIECE_COLOR) {}
  canMove(board: Board, p1: Position, p2: Position): Boolean {
    function isValid(): Boolean {
      return true;
    }
    if (!isValid()) {
      return false;
    }

    return true;
  }
}

type Position = {
  x: number;
  y: number;
};

enum PIECE_COLOR {
  'BLACK',
  'WHITE',
}

class Board {
  board: null | any[][] = null;

  constructor() {
    this.board = new Array(8).fill(null).map(() => new Array(8).fill(null));
  }

  place(row: number, col: number, piece: Piece | null): void {
    if (this.board) this.board[row][col] = piece;
  }

  getPiece(pos: Position) {
    if (this.board) return this.board[pos.x][pos.y];
    return null;
  }
}

enum GAME_STATE {
  ACTIVE,
  STALE_MATE,
  CHECK_MATE,
  INACTIVE,
  DRAW,
}

class Player {
  private turn = false;

  constructor(
    readonly name: string,
    readonly color: string,
  ) {}

  setTurn(turn: boolean) {
    return (this.turn = turn);
  }

  getTurn() {
    return this.turn;
  }
}

class ChessGame {
  p1: Player;
  p2: Player;
  board: Board;
  currentTurn: Player;
  currentState: GAME_STATE;
  winner: Player | null;
  constructor(board: Board, p1: Player, p2: Player) {
    this.board = board;
    this.p1 = p1;
    this.p2 = p2;
    this.currentTurn = this.p1;
    this.intializePieces();
    this.currentState = GAME_STATE.ACTIVE;
    this.winner = null;
  }

  private intializePieces() {
    const backRank = [Rook, Knight, Bishop, Queen, King, Bishop, Knight, Rook];
    for (let col = 0; col < 8; col++) {
      this.board.place(0, col, new backRank[col](PIECE_COLOR.WHITE));
      this.board.place(1, col, new Pawn(PIECE_COLOR.WHITE));
      this.board.place(6, col, new Pawn(PIECE_COLOR.BLACK));
      this.board.place(7, col, new backRank[col](PIECE_COLOR.BLACK));
    }
  }

  move(player: Player, pos1, pos2) {
    // check game state
    if (this.currentState != GAME_STATE.ACTIVE) {
      throw new Error('Game not active');
    }

    // Valiate player turn
    if (this.currentTurn != player) {
      throw new Error('Invalid move wrong player');
    }

    // canMove
    let piece = this.board.getPiece(pos1);
    if (
      !piece ||
      piece.color != player.color ||
      !piece.canMove(this.board, pos1, pos2)
    ) {
      throw new Error('Invalid move');
    } else {
      this.board.place(pos1.x, pos1.y, null);
      this.board.place(pos2.x, pos2.y, piece);
    }

    // switch player turn
    if (this.currentTurn === this.p1) {
      this.currentTurn = this.p2;
    } else {
      this.currentTurn === this.p1;
    }

    // checkGameState()
    this.currentState = this.checkCurrentGameState(player);
  }

  private checkCurrentGameState(player: Player) {
    return GAME_STATE.ACTIVE;
  }
}

class ChessEngine {
  constructor() {}

  initalizeGame(p1: Player, p2: Player) {
    return new ChessGame(new Board(), p1, p2);
  }
}
