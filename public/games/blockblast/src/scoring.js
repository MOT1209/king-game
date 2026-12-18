/**
 * قواعد النقاط والكومبو — دوال نقية بلا DOM.
 * القاعدة: 100 لكل خط + 50 لكل خط إضافي متزامن، مضروبة في مضاعف الكومبو المتتالي.
 */

export const BLOCK_POINTS = 10;
export const LINE_POINTS = 100;
export const EXTRA_LINE_BONUS = 50;
export const MAX_COMBO = 9;

export function scoreForPlacement(piece) {
    const blocks = piece && Number.isFinite(piece.blockCount) ? piece.blockCount : 0;
    return blocks * BLOCK_POINTS;
}

/** مضاعف الكومبو: 1 لأول مسح، ثم 2، 3 … بحد أقصى MAX_COMBO. */
export function comboMultiplier(combo) {
    if (!Number.isFinite(combo) || combo < 1) return 1;
    return Math.min(Math.floor(combo), MAX_COMBO);
}

export function scoreForClear(totalLines, combo = 1) {
    if (!Number.isFinite(totalLines) || totalLines <= 0) return 0;
    const extraLines = totalLines > 1 ? (totalLines - 1) * EXTRA_LINE_BONUS : 0;
    return (totalLines * LINE_POINTS + extraLines) * comboMultiplier(combo);
}

/** الكومبو يزيد فقط عند المسح، ويُصفَّر عند وضع قطعة لا تمسح شيئًا. */
export function nextCombo(previousCombo, totalLines) {
    if (!Number.isFinite(totalLines) || totalLines <= 0) return 0;
    const previous = Number.isFinite(previousCombo) ? previousCombo : 0;
    return Math.min(previous + 1, MAX_COMBO);
}
