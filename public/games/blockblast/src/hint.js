/**
 * اقتراح أفضل حركة — منطق نقي بلا DOM.
 * يجرّب كل قطعة في الصينية في كل موضع ممكن، ويختار الأفضل بترتيب:
 * خطوط أكثر، ثم نقاط أكثر، ثم التصاق أكبر بالخلايا المملوءة/الحواف،
 * ثم الأكبر حجمًا، ثم الأعلى/الأيسر عند التعادل (حتمي وقابل للاختبار).
 */

import { canPlace, cloneBoard, applyPiece, clearCompletedLines } from './board.js';
import { scoreForPlacement, scoreForClear, nextCombo } from './scoring.js';

/** عدد جوانب مكعبات القطعة الملاصقة لخلية مملوءة أصلًا أو لحافة اللوحة. */
function contactScore(board, piece, startRow, startCol) {
    let contact = 0;
    for (let r = 0; r < piece.rows; r++) {
        for (let c = 0; c < piece.cols; c++) {
            if (piece.shape[r][c] !== 1) continue;
            const row = startRow + r;
            const col = startCol + c;
            if (row === 0 || col === 0 || row === board.length - 1 || col === board[0].length - 1) contact += 1;
            if (row > 0 && board[row - 1][col] !== 0) contact += 1;
            if (row < board.length - 1 && board[row + 1][col] !== 0) contact += 1;
            if (col > 0 && board[row][col - 1] !== 0) contact += 1;
            if (col < board[0].length - 1 && board[row][col + 1] !== 0) contact += 1;
        }
    }
    return contact;
}

/** هل الحركة المرشحة أفضل من الحالية حسب قواعد الترتيب أعلاه؟ */
function isBetter(candidate, best) {
    if (!best) return true;
    if (candidate.lines !== best.lines) return candidate.lines > best.lines;
    if (candidate.scoreGain !== best.scoreGain) return candidate.scoreGain > best.scoreGain;
    if (candidate.contact !== best.contact) return candidate.contact > best.contact;
    if (candidate.piece.blockCount !== best.piece.blockCount) return candidate.piece.blockCount > best.piece.blockCount;
    if (candidate.row !== best.row) return candidate.row < best.row;
    return candidate.col < best.col;
}

/**
 * أفضل موضع لأي قطعة في الصينية، أو null إذا لم توجد حركة ممكنة.
 * يعيد { slotIndex, row, col, lines, scoreGain, piece }.
 */
export function findBestPlacement(board, tray, { comboCount = 0 } = {}) {
    let best = null;

    tray.forEach((piece, slotIndex) => {
        if (!piece) return;
        for (let row = 0; row <= board.length - piece.rows; row++) {
            for (let col = 0; col <= board[0].length - piece.cols; col++) {
                if (!canPlace(board, piece, row, col)) continue;

                const simulated = cloneBoard(board);
                applyPiece(simulated, piece, row, col);
                const cleared = clearCompletedLines(simulated);
                const lines = cleared.totalLines;
                const scoreGain = scoreForPlacement(piece)
                    + (lines > 0 ? scoreForClear(lines, nextCombo(comboCount, lines)) : 0);

                const candidate = {
                    slotIndex,
                    row,
                    col,
                    lines,
                    scoreGain,
                    contact: contactScore(board, piece, row, col),
                    piece
                };
                if (isBetter(candidate, best)) best = candidate;
            }
        }
    });

    if (best) delete best.contact;
    return best;
}
