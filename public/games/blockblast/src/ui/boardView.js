/**
 * عرض اللوحة — كل تعامل مع خلايا الشبكة في DOM.
 */

export function renderBoardCells(boardEl, size) {
    boardEl.innerHTML = '';
    const cells = new Array(size * size);

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;
            boardEl.appendChild(cell);
            cells[row * size + col] = cell;
        }
    }

    return cells;
}

/** مزامنة الخلايا مع المصفوفة. إزالة صنف clearing هنا هي ما يمنع «اختفاء» الخلايا. */
export function syncBoard(cells, board, size) {
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const cell = cells[row * size + col];
            if (!cell) continue;

            const value = board[row][col];
            cell.classList.remove('clearing');

            if (value !== 0) {
                cell.classList.add('filled');
                cell.dataset.color = value;
            } else {
                cell.classList.remove('filled');
                cell.removeAttribute('data-color');
            }
        }
    }
}

export function highlightPreview(cells, size, piece, startRow, startCol, isValid) {
    clearPreviewHighlight(cells);
    const className = isValid ? 'preview-valid' : 'preview-invalid';

    for (let r = 0; r < piece.rows; r++) {
        for (let c = 0; c < piece.cols; c++) {
            if (piece.shape[r][c] !== 1) continue;

            const targetRow = startRow + r;
            const targetCol = startCol + c;
            if (targetRow >= size || targetCol >= size) continue;

            const cell = cells[targetRow * size + targetCol];
            if (cell) cell.classList.add(className);
        }
    }
}

export function clearPreviewHighlight(cells) {
    cells.forEach(cell => {
        if (cell) cell.classList.remove('preview-valid', 'preview-invalid');
    });
}
