/**
 * مكتبة الأشكال وتوليد الصينية — منطق نقي بقبول مولّد أرقام عشوائية قابل للاستبدال
 * (وهو ما يجعل الاختبارات حتمية). التوزيع وزني: الوزن داخل تعريف كل شكل نفسه،
 * فلا توجد قائمتان منفصلتان يمكن أن تنحرف إحداهما عن الأخرى.
 */

import { canPlace, isBoardEmpty } from './board.js';

export const TRAY_SLOTS = 3;

// كل شكل يحمل وزنه: الأكبر يظهر أكثر. الخطوط الطويلة (5 مكعبات) والمربع 3×3
// بأوزان منخفضة لأنها الأصعب وضعًا، فيقلّ احتمال الخسارة التعسفية.
export const SHAPES = [
    { shape: [[1]], color: 1, weight: 15 },

    // خطوط أفقية
    { shape: [[1, 1]], color: 2, weight: 12 },
    { shape: [[1, 1, 1]], color: 2, weight: 10 },
    { shape: [[1, 1, 1, 1]], color: 7, weight: 6 },
    { shape: [[1, 1, 1, 1, 1]], color: 7, weight: 3 },

    // خطوط عمودية
    { shape: [[1], [1]], color: 3, weight: 12 },
    { shape: [[1], [1], [1]], color: 3, weight: 10 },
    { shape: [[1], [1], [1], [1]], color: 7, weight: 6 },
    { shape: [[1], [1], [1], [1], [1]], color: 7, weight: 3 },

    // مربعات
    { shape: [[1, 1], [1, 1]], color: 4, weight: 10 },
    { shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], color: 8, weight: 4 },

    // أشكال L صغيرة (2×2)
    { shape: [[1, 0], [1, 1]], color: 5, weight: 10 },
    { shape: [[0, 1], [1, 1]], color: 5, weight: 10 },
    { shape: [[1, 1], [1, 0]], color: 5, weight: 10 },
    { shape: [[1, 1], [0, 1]], color: 5, weight: 10 },

    // أشكال L كبيرة (3×3)
    { shape: [[1, 0, 0], [1, 0, 0], [1, 1, 1]], color: 6, weight: 7 },
    { shape: [[0, 0, 1], [0, 0, 1], [1, 1, 1]], color: 6, weight: 7 },
    { shape: [[1, 1, 1], [1, 0, 0], [1, 0, 0]], color: 6, weight: 7 },
    { shape: [[1, 1, 1], [0, 0, 1], [0, 0, 1]], color: 6, weight: 7 },

    // أشكال T
    { shape: [[1, 1, 1], [0, 1, 0]], color: 1, weight: 8 },
    { shape: [[0, 1, 0], [1, 1, 1]], color: 1, weight: 8 },
    { shape: [[1, 0], [1, 1], [1, 0]], color: 1, weight: 8 },
    { shape: [[0, 1], [1, 1], [0, 1]], color: 1, weight: 8 },

    // أشكال Z و S
    { shape: [[1, 1, 0], [0, 1, 1]], color: 4, weight: 7 },
    { shape: [[0, 1, 1], [1, 1, 0]], color: 4, weight: 7 },
    { shape: [[1, 0], [1, 1], [0, 1]], color: 4, weight: 7 },
    { shape: [[0, 1], [1, 1], [1, 0]], color: 4, weight: 7 }
];

/** مجموع أوزان كل الأشكال — أساس الاختيار الموزون. */
function totalWeight() {
    return SHAPES.reduce((sum, definition) => sum + definition.weight, 0);
}

/** اختيار شكل وفق الأوزان المعرّفة في SHAPES نفسها. */
function weightedRandomShape(random = Math.random) {
    const total = totalWeight();
    const target = Math.min(Math.max(random(), 0), 0.999999999) * total;

    let running = 0;
    for (const definition of SHAPES) {
        running += definition.weight;
        if (target < running) return createPiece(definition);
    }

    return createPiece(SHAPES[SHAPES.length - 1]);
}

export function createRandomPiece(random = Math.random) {
    return weightedRandomShape(random);
}

/** بصمة نصية ثابتة (FNV-1a) تُستخدم كبذرة لتحدي اليوم. */
export function hashSeedString(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
        hash ^= value.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

/**
 * مولّد عشوائي حتمي (mulberry32) بحالة قابلة للحفظ والاستعادة،
 * بحيث يعيد تحميل الصفحة متابعة تسلسل القطع نفسه في تحدي اليوم.
 */
export function createSeededRng(seed) {
    let state = (seed >>> 0) || 2166136261;
    return {
        next() {
            state = (state + 0x6D2B79F5) >>> 0;
            let t = state;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        },
        getState() {
            return state >>> 0;
        },
        setState(nextState) {
            state = nextState >>> 0;
        }
    };
}

/** يبني كائن قطعة كامل (أبعاد + عدد المكعبات) من تعريف شكل. */
export function createPiece(definition) {
    const { shape, color } = definition;
    return {
        shape,
        color,
        rows: shape.length,
        cols: shape[0].length,
        blockCount: shape.flat().filter(value => value === 1).length
    };
}

/** أول موضع صالح للقطعة، أو null إذا لم تكن قابلة للوضع. */
export function findFirstPlacement(board, piece) {
    for (let row = 0; row <= board.length - piece.rows; row++) {
        for (let col = 0; col <= board[0].length - piece.cols; col++) {
            if (canPlace(board, piece, row, col)) return { row, col };
        }
    }
    return null;
}

export function anyPieceFits(board, pieces) {
    return pieces.some(piece => piece !== null && piece !== undefined && findFirstPlacement(board, piece) !== null);
}

/**
 * يعيد صينية كاملة: يملأ الخانات الفارغة فقط ويحافظ على القطع الحالية.
 * يعيد المحاولة حتى توجد حركة ممكنة، فلا يخسر اللاعب بلا لعب.
 */
export function createPlayableTray(board, existing = [], { random = Math.random, maxAttempts = 40 } = {}) {
    const tray = existing.slice();
    const emptyIndexes = [];

    for (let index = 0; index < tray.length; index++) {
        if (!tray[index]) emptyIndexes.push(index);
    }
    if (emptyIndexes.length === 0) return tray;

    // على لوحة فارغة أي قطعة تُوضع، فلا حاجة لتكرار المحاولات
    const attempts = isBoardEmpty(board) ? 1 : maxAttempts;

    for (let attempt = 0; attempt < attempts; attempt++) {
        emptyIndexes.forEach(index => {
            tray[index] = createRandomPiece(random);
        });
        if (anyPieceFits(board, tray)) break;
    }

    return tray;
}
