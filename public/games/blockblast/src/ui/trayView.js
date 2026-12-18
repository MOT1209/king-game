/**
 * عرض قطعة داخل خانة الصينية. الحجم يأتي من متغيّر CSS --pb ليتكيّف مع الشاشة.
 */

export function renderPieceInSlot(slot, piece, onReady) {
    slot.innerHTML = '';
    if (!piece) return null;

    const pieceEl = document.createElement('div');
    pieceEl.classList.add('draggable-piece');
    pieceEl.style.gridTemplateColumns = `repeat(${piece.cols}, var(--pb))`;
    pieceEl.style.gridTemplateRows = `repeat(${piece.rows}, var(--pb))`;

    for (let row = 0; row < piece.rows; row++) {
        for (let col = 0; col < piece.cols; col++) {
            const block = document.createElement('div');
            if (piece.shape[row][col] === 1) {
                block.classList.add('piece-block');
                block.dataset.color = piece.color;
            } else {
                block.style.visibility = 'hidden';
            }
            pieceEl.appendChild(block);
        }
    }

    slot.appendChild(pieceEl);
    if (onReady) onReady(pieceEl, piece);
    return pieceEl;
}
