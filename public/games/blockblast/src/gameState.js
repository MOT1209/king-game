/**
 * حفظ واستعادة الجولة: تحويل الحالة إلى لقطة قابلة للتسلسل، والتحقق الكامل
 * عند القراءة حتى لا تكسر بيانات تالفة أو قديمة اللعبة.
 *
 * قواعد التحقق مقصودة أن تكون صارمة: أي حقل غير متوقع ⇒ نرفض اللقطة ونبدأ جولة جديدة.
 */

import { createPiece } from './pieces.js';

export const SAVE_VERSION = 1;
export const UNDO_LIMIT = 3;
export const GAME_MODES = ['classic', 'daily', 'timed', 'pieces'];
export const TIMED_MS = 60000;
export const PIECES_CHALLENGE_COUNT = 100;
const MAX_COLOR = 8;
const MAX_SHAPE_SIDE = 8;
const MAX_COMBO = 9;

export function encodeSnapshot(
    { board, tray, score, comboCount, undoCount = UNDO_LIMIT, rerollLeft = 1, mode = 'classic', modeProgress = 0, rngState = 0 },
    size
) {
    return JSON.stringify({
        version: SAVE_VERSION,
        size,
        board,
        tray: tray.map(piece => (piece ? { shape: piece.shape, color: piece.color } : null)),
        score,
        comboCount,
        undoCount,
        rerollLeft,
        mode,
        modeProgress,
        rngState
    });
}

export function decodeSnapshot(raw, size) {
    if (typeof raw !== 'string' || raw === '') return null;

    let data;
    try {
        data = JSON.parse(raw);
    } catch (error) {
        return null;
    }

    return fromSnapshot(data, size);
}

export function fromSnapshot(data, size) {
    if (!data || typeof data !== 'object') return null;
    if (data.version !== SAVE_VERSION || data.size !== size) return null;
    if (!isValidBoard(data.board, size)) return null;
    if (!Array.isArray(data.tray) || data.tray.length !== 3) return null;
    if (!Number.isFinite(data.score) || data.score < 0) return null;

    const tray = [];
    for (const rawPiece of data.tray) {
        if (rawPiece === null) {
            tray.push(null);
            continue;
        }
        const piece = readPiece(rawPiece);
        if (!piece) return null;
        tray.push(piece);
    }

    const comboCount = Number.isFinite(data.comboCount) && data.comboCount > 0
        ? Math.min(Math.floor(data.comboCount), MAX_COMBO)
        : 0;

    // التراجع المتبقي: اللقطات القديمة بلا الحقل تحصل على الحد الكامل،
    // وأي قيمة حاضرة غير صالحة ترفض اللقطة كلها.
    let undoCount = UNDO_LIMIT;
    if (data.undoCount !== undefined) {
        if (!Number.isInteger(data.undoCount) || data.undoCount < 0 || data.undoCount > UNDO_LIMIT) return null;
        undoCount = data.undoCount;
    }

    let rerollLeft = 1;
    if (data.rerollLeft !== undefined) {
        if (!Number.isInteger(data.rerollLeft) || data.rerollLeft < 0 || data.rerollLeft > 1) return null;
        rerollLeft = data.rerollLeft;
    }

    let mode = 'classic';
    if (data.mode !== undefined) {
        if (!GAME_MODES.includes(data.mode)) return null;
        mode = data.mode;
    }

    let modeProgress = 0;
    if (data.modeProgress !== undefined) {
        if (!Number.isInteger(data.modeProgress) || data.modeProgress < 0) return null;
        modeProgress = data.modeProgress;
    }
    if (mode === 'timed') {
        if (modeProgress === 0) modeProgress = TIMED_MS;
        if (modeProgress > TIMED_MS) return null;
    }
    if (mode === 'pieces' && modeProgress > PIECES_CHALLENGE_COUNT) return null;

    let rngState = 0;
    if (data.rngState !== undefined) {
        if (!Number.isInteger(data.rngState) || data.rngState < 0 || data.rngState > 4294967295) return null;
        rngState = data.rngState;
    }

    return {
        board: data.board.map(row => row.slice()),
        tray,
        score: Math.floor(data.score),
        comboCount,
        undoCount,
        rerollLeft,
        mode,
        modeProgress,
        rngState
    };
}

function isValidBoard(board, size) {
    if (!Array.isArray(board) || board.length !== size) return false;

    return board.every(row =>
        Array.isArray(row) &&
        row.length === size &&
        row.every(value => Number.isInteger(value) && value >= 0 && value <= MAX_COLOR)
    );
}

function readPiece(rawPiece) {
    if (!rawPiece || typeof rawPiece !== 'object') return null;
    if (!Number.isInteger(rawPiece.color) || rawPiece.color < 1 || rawPiece.color > MAX_COLOR) return null;

    const { shape } = rawPiece;
    if (!Array.isArray(shape) || shape.length === 0 || shape.length > MAX_SHAPE_SIDE) return null;

    const cols = Array.isArray(shape[0]) ? shape[0].length : 0;
    if (cols === 0 || cols > MAX_SHAPE_SIDE) return null;

    const isRectangular = shape.every(row =>
        Array.isArray(row) &&
        row.length === cols &&
        row.every(value => value === 0 || value === 1)
    );
    if (!isRectangular) return null;
    if (!shape.some(row => row.includes(1))) return null;

    return createPiece({ shape: shape.map(row => row.slice()), color: rawPiece.color });
}
