/**
 * محرك السحب والإفلات (Pointer Events).
 * يقيس خلية اللوحة من DOM، يكبّر القطعة لمطابقة الشبكة،
 * ويستخدم نقطة ارتساء واحدة للرسم والحساب حتى يقع الإفلات حيث تراه العين.
 */

const PIECE_GAP = 3; // الفاصل بين مكعبات القطعة (مطابق لـ CSS)

/**
 * يحوّل العمود البصري (من اليسار) إلى العمود المنطقي.
 * في RTL تظهر الخلية المنطقية الأولى يمينًا، فتنعكس الجهة:
 * البصري 0 (يسار الشاشة) يقابل المنطقي (boardSize - pieceCols).
 */
export function toLogicalCol(visualCol, pieceCols, boardSize, isRtl = false) {
    const maxStart = boardSize - pieceCols;
    const clamped = Math.max(0, Math.min(maxStart, visualCol));
    return isRtl ? maxStart - clamped : clamped;
}

export function createDragController({
    boardEl,
    size,
    canPlace,
    preview,
    clearPreview,
    onDrop,
    isBlocked = () => false,
    onDragStart = () => {}
}) {
    let cachedMetrics = null;

    function getMetrics() {
        if (cachedMetrics) return cachedMetrics;
        const referenceCell = boardEl.querySelector('.cell');
        const cellRect = referenceCell ? referenceCell.getBoundingClientRect() : { width: 40 };
        const gap = parseFloat(getComputedStyle(boardEl).columnGap) || 0;
        cachedMetrics = {
            rect: boardEl.getBoundingClientRect(),
            cellSize: cellRect.width,
            gap,
            pitch: cellRect.width + gap,
            direction: getComputedStyle(boardEl).direction
        };
        return cachedMetrics;
    }

    function attach(pieceEl, piece, slotIndex) {
        let isDragging = false;
        let activePieceEl = null;
        let dragWidth = 0;
        let dragHeight = 0;

        const updateFloatingPosition = (x, y) => {
            if (!activePieceEl) return;
            activePieceEl.style.left = `${x - dragWidth / 2}px`;
            activePieceEl.style.top = `${y - dragHeight / 2}px`;
        };

        const getGridPosition = (x, y) => {
            const { rect, pitch, direction } = getMetrics();

            if (x < rect.left - pitch || x > rect.right + pitch ||
                y < rect.top - pitch || y > rect.bottom + pitch) {
                return null;
            }

            // العمود البصري يُقاس من يسار الشاشة دائمًا، ثم يُعكَس في RTL
            // ليطابق المنطق: القطعة يجب أن تسقط حيث تراها العين على اللوحة.
            const visualCol = Math.round((x - dragWidth / 2 - rect.left) / pitch);
            const col = toLogicalCol(visualCol, piece.cols, size, direction === 'rtl');
            let row = Math.round((y - dragHeight / 2 - rect.top) / pitch);

            // الالتصاق داخل حدود الشبكة بأعداد صحيحة فقط
            row = Math.max(0, Math.min(size - piece.rows, row));

            return { row, col };
        };

        const updatePreview = (x, y) => {
            clearPreview();
            const position = getGridPosition(x, y);
            if (position) {
                preview(piece, position.row, position.col, canPlace(piece, position.row, position.col));
            }
            return position;
        };

        const stopDrag = (e) => {
            if (!isDragging) return;
            isDragging = false;
            cachedMetrics = null;

            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerup', stopDrag);
            document.removeEventListener('pointercancel', stopDrag);
            clearPreview();

            if (activePieceEl) {
                activePieceEl.remove();
                activePieceEl = null;
            }
            pieceEl.style.opacity = '1';

            // إلغاء المؤشر (مكالمة واردة) لا يعني إفلاتًا
            if (e.type === 'pointercancel') return;

            const position = getGridPosition(e.clientX, e.clientY);
            if (position && canPlace(piece, position.row, position.col)) {
                onDrop(piece, position.row, position.col, slotIndex);
            }
        };

        const onPointerMove = (e) => {
            if (!isDragging) return;
            if (e.cancelable) e.preventDefault();
            updateFloatingPosition(e.clientX, e.clientY);
            updatePreview(e.clientX, e.clientY);
        };

        const onPointerDown = (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            if (isBlocked()) return;

            e.preventDefault();
            onDragStart();

            const metrics = getMetrics();
            const previewRect = pieceEl.getBoundingClientRect();
            const blockSize = (previewRect.width - (piece.cols - 1) * PIECE_GAP) / piece.cols || 22;
            const scale = metrics.cellSize / blockSize;

            // البصمة الفعلية على اللوحة: مكعبات بحجم الخلية وفجوات بفجوة اللوحة نفسها،
            // لا فجوة الصينية مضروبة في معامل التكبير (كانت تنحرف في القطع العريضة).
            dragWidth = piece.cols * metrics.cellSize + (piece.cols - 1) * metrics.gap;
            dragHeight = piece.rows * metrics.cellSize + (piece.rows - 1) * metrics.gap;

            activePieceEl = pieceEl.cloneNode(true);
            activePieceEl.classList.add('dragging');
            activePieceEl.style.width = `${previewRect.width}px`;
            activePieceEl.style.height = `${previewRect.height}px`;
            activePieceEl.style.gap = `${metrics.gap / scale}px`;
            activePieceEl.style.transformOrigin = 'top left';
            activePieceEl.style.transform = `scale(${scale})`;
            document.body.appendChild(activePieceEl);

            pieceEl.style.opacity = '0.25';
            isDragging = true;

            try {
                pieceEl.setPointerCapture(e.pointerId);
            } catch (error) {
                // متصفحات قديمة بلا التقاط مؤشر: أحداث document تكفي
            }

            updateFloatingPosition(e.clientX, e.clientY);
            updatePreview(e.clientX, e.clientY);

            document.addEventListener('pointermove', onPointerMove);
            document.addEventListener('pointerup', stopDrag);
            document.addEventListener('pointercancel', stopDrag);
        };

        pieceEl.addEventListener('pointerdown', onPointerDown);
    }

    return { attach, getMetrics };
}
