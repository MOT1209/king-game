/**
 * منطق اللوحة الخالص — بلا DOM وبلا حالة عامة، لذا يُختبر مباشرة في Node.
 */

export const GRID_SIZE = 8;

export function createEmptyBoard(size = GRID_SIZE) {
    return Array.from({ length: size }, () => new Array(size).fill(0));
}

export function cloneBoard(board) {
    return board.map(row => row.slice());
}

export function isBoardEmpty(board) {
    return board.every(row => row.every(value => value === 0));
}

/**
 * هل يمكن وضع القطعة بهذا الموضع؟ (حدود + تعارض مع خلايا مشغولة)
 */
export function canPlace(board, piece, startRow, startCol) {
    if (!piece || !Array.isArray(piece.shape)) return false;
    if (!Number.isInteger(startRow) || !Number.isInteger(startCol)) return false;
    if (startRow < 0 || startCol < 0) return false;
    if (startRow + piece.rows > board.length || startCol + piece.cols > board[0].length) return false;

    for (let r = 0; r < piece.rows; r++) {
        for (let c = 0; c < piece.cols; c++) {
            if (piece.shape[r][c] === 1 && board[startRow + r][startCol + c] !== 0) {
                return false;
            }
        }
    }
    return true;
}

/** يكتب القطعة في المصفوفة (تعديل في المكان) ويعيدها. */
export function applyPiece(board, piece, startRow, startCol) {
    for (let r = 0; r < piece.rows; r++) {
        for (let c = 0; c < piece.cols; c++) {
            if (piece.shape[r][c] === 1) {
                board[startRow + r][startCol + c] = piece.color;
            }
        }
    }
    return board;
}

/** يحدد الصفوف والأعمدة المكتملة. */
export function findCompletedLines(board) {
    const size = board.length;
    const rows = [];
    const cols = [];

    for (let r = 0; r < size; r++) {
        if (board[r].every(value => value !== 0)) rows.push(r);
    }

    for (let c = 0; c < size; c++) {
        let isFull = true;
        for (let r = 0; r < size; r++) {
            if (board[r][c] === 0) {
                isFull = false;
                break;
            }
        }
        if (isFull) cols.push(c);
    }

    return { rows, cols };
}

/**
 * يمسح الصفوف/الأعمدة المكتملة ويعيد تفاصيل ما مُسح.
 * ألوان الخلايا تُقرأ قبل التصفير، والمصفوفة تُصفَّر فورًا حتى يكون
 * فحص نهاية اللعبة صحيحًا مهما كان توقيت حركة المسح في الواجهة.
 */
export function clearCompletedLines(board) {
    const { rows, cols } = findCompletedLines(board);
    const size = board.length;
    const cells = [];
    const seen = new Set();

    const collect = (row, col) => {
        const index = row * size + col;
        if (seen.has(index)) return;
        seen.add(index);
        cells.push({ row, col, color: board[row][col] || 1 });
    };

    rows.forEach(row => {
        for (let c = 0; c < size; c++) collect(row, c);
    });
    cols.forEach(col => {
        for (let r = 0; r < size; r++) collect(r, col);
    });

    cells.forEach(({ row, col }) => {
        board[row][col] = 0;
    });

    return { rows, cols, totalLines: rows.length + cols.length, cells };
}
