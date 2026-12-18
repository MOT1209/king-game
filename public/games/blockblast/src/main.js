/**
 * نقطة الدخول: تربط منطق اللوحة/القطع/النقاط بالواجهة.
 * لا تحتوي أي قاعدة لعب — كل القواعد في board.js و pieces.js و scoring.js.
 */

import { GRID_SIZE, createEmptyBoard, cloneBoard, canPlace, applyPiece, clearCompletedLines } from './board.js';
import { TRAY_SLOTS, createPlayableTray, anyPieceFits, findFirstPlacement, hashSeedString, createSeededRng } from './pieces.js';
import { scoreForPlacement, scoreForClear, nextCombo } from './scoring.js';
import { findBestPlacement } from './hint.js';
import {
    ACHIEVEMENTS, loadProgression, saveProgression, recordPlacement,
    recordGameOver, getDailyMissions, todayKey
} from './progression.js';
import { STORAGE_KEYS, readNumber, readString, writeValue, clearValue } from './storage.js';
import { UNDO_LIMIT, TIMED_MS, PIECES_CHALLENGE_COUNT, encodeSnapshot, decodeSnapshot } from './gameState.js';
import { createAudioEngine } from './audio.js';
import { renderBoardCells, syncBoard, highlightPreview, clearPreviewHighlight } from './ui/boardView.js';
import { renderPieceInSlot } from './ui/trayView.js';
import { createDragController } from './ui/dragController.js';

const CLEAR_ANIMATION_MS = 320; // مطابق لمدة حركة المسح في CSS
const COLOR_HEX = { 1: '#00d5f2', 2: '#43e97b', 3: '#ff0844', 4: '#fda085', 5: '#c47ff5', 6: '#ff9a9e', 7: '#0072ff', 8: '#f83600' };
const VOLUME_LEVELS = [
    { value: 1, label: 'عالٍ' },
    { value: 0.5, label: 'متوسط' },
    { value: 0.2, label: 'منخفض' }
];
const THEMES = ['dark', 'light', 'high-contrast'];
const THEME_LABELS = { dark: 'الوضع المظلم', light: 'الوضع الفاتح', 'high-contrast': 'وضع عالي التباين' };

function boot() {
    // ===== الحالة =====
    let board = createEmptyBoard();
    let score = 0;
    let highScore = readNumber(STORAGE_KEYS.highScore, 0);
    let comboCount = 0;
    let soundEnabled = readString(STORAGE_KEYS.sound, 'on') !== 'off';
    let tray = new Array(TRAY_SLOTS).fill(null);
    let cellEls = [];
    let gameId = 0;
    let pendingTimers = [];
    let inputLocked = false; // يقفل بدء السحب أثناء حركة المسح
    let undoCount = UNDO_LIMIT;
    let undoStack = [];
    let rerollLeft = 1;
    let mode = 'classic';
    let seededRng = null;
    let modeTimerId = null;
    let modeDeadline = 0;
    let piecesInChallenge = 0;
    let progression = loadProgression();
    let toastTimerId = null;
    let menuOpen = false;
    let menuDismissible = false;
    let timedPausedRemaining = null;
    let soundVolume = readVolume();
    let manualReducedMotion = readString(STORAGE_KEYS.motion, 'auto') === 'reduce';
    let hapticsEnabled = readString(STORAGE_KEYS.haptics, 'on') !== 'off';

    // ===== عناصر الواجهة =====
    const boardEl = document.getElementById('game-board');
    const scoreEl = document.getElementById('current-score');
    const highScoreEl = document.getElementById('high-score');
    const comboDisplayEl = document.getElementById('combo-display');
    const comboCountEl = document.getElementById('combo-count');
    const traySlots = document.querySelectorAll('.piece-slot');
    const modalEl = document.getElementById('game-over-modal');
    const finalScoreEl = document.getElementById('final-score');
    const newHighScoreMsg = document.getElementById('new-high-score-msg');
    const playAgainBtn = document.getElementById('play-again-btn');
    const restartBtn = document.getElementById('restart-btn');
    const soundBtn = document.getElementById('sound-btn');
    const soundIcon = document.getElementById('sound-icon');
    const themeBtn = document.getElementById('theme-btn');
    const undoBtn = document.getElementById('undo-btn');
    const hintBtn = document.getElementById('hint-btn');
    const statsBtn = document.getElementById('stats-btn');
    const modeBadgeEl = document.getElementById('mode-badge');
    const rerollBtn = document.getElementById('reroll-btn');
    const statsDialogEl = document.getElementById('stats-dialog');
    const statsTotalsEl = document.getElementById('stats-totals');
    const statsMissionsEl = document.getElementById('stats-missions');
    const statsAchievementsEl = document.getElementById('stats-achievements');
    const statsCloseBtn = document.getElementById('stats-close-btn');
    const volumeBtn = document.getElementById('volume-btn');
    const motionBtn = document.getElementById('motion-btn');
    const hapticsBtn = document.getElementById('haptics-btn');
    const particleLayerEl = document.getElementById('particle-layer');
    const menuEl = document.getElementById('main-menu');
    const continueBtn = document.getElementById('continue-btn');
    const newGameBtn = document.getElementById('new-game-btn');
    const menuStatsBtn = document.getElementById('menu-stats-btn');
    const menuBestScoreEl = document.getElementById('menu-best-score');
    const menuDailyListEl = document.getElementById('menu-daily-list');
    const menuHomeBtn = document.getElementById('menu-home-btn');
    const gameoverMenuBtn = document.getElementById('gameover-menu-btn');
    const toastEl = document.getElementById('achievement-toast');
    const toastTextEl = document.getElementById('achievement-toast-text');
    const a11yStatusEl = document.getElementById('a11y-status');
    const containerEl = document.querySelector('.game-container');
    const modalContentEl = modalEl.querySelector('.modal-content');

    const audio = createAudioEngine({ isEnabled: () => soundEnabled, volume: soundVolume });

    // ===== الإتاحة =====
    let keyboardSelection = null; // { slotIndex, row, col }
    let lastFocusedElement = null;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function describePiece(piece) {
        if (!piece) return 'خانة فارغة';
        const blocks = piece.blockCount === 1 ? 'مكعب واحد' : `${piece.blockCount} مكعبات`;
        return `${blocks}، بحجم ${piece.rows} في ${piece.cols}`;
    }

    // كل إعلان يمرّ عبر منطقة live واحدة
    function announce(message) {
        if (a11yStatusEl) a11yStatusEl.textContent = message;
    }

    function syncUndoButton() {
        const usable = undoCount > 0 && undoStack.length > 0 && !inputLocked
            && modalEl.classList.contains('hidden');
        undoBtn.disabled = !usable;
        undoBtn.setAttribute('aria-label', `تراجع عن آخر وضع (${undoCount} متبقية)`);
        undoBtn.title = `تراجع (${undoCount} متبقية)`;
    }

    function rememberUndoSnapshot() {
        if (undoCount <= 0) return;
        undoStack.push({ board: cloneBoard(board), tray: tray.slice(), score, comboCount, piecesInChallenge });
        if (undoStack.length > 200) undoStack.shift();
    }

    function readVolume() {
        const parsed = Number.parseFloat(readString(STORAGE_KEYS.volume, '1'));
        return VOLUME_LEVELS.some(level => level.value === parsed) ? parsed : 1;
    }

    function syncRerollButton() {
        const usable = rerollLeft > 0 && !inputLocked
            && modalEl.classList.contains('hidden') && tray.some(piece => piece !== null);
        rerollBtn.disabled = !usable;
        rerollBtn.textContent = `🎲 توليد جديد (${rerollLeft})`;
    }

    function currentModeProgress() {
        if (mode === 'timed') {
            return timedPausedRemaining !== null
                ? timedPausedRemaining
                : Math.max(0, modeDeadline - Date.now());
        }
        if (mode === 'pieces') return piecesInChallenge;
        return 0;
    }

    function updateModeBadge() {
        if (mode === 'classic') {
            modeBadgeEl.classList.add('hidden');
            return;
        }
        modeBadgeEl.classList.remove('hidden');
        if (mode === 'daily') modeBadgeEl.textContent = '📅 تحدي اليوم';
        else if (mode === 'timed') modeBadgeEl.textContent = `⏱ ${Math.ceil(Math.max(0, modeDeadline - Date.now()) / 1000)}ث`;
        else if (mode === 'pieces') modeBadgeEl.textContent = `🧩 ${Math.max(0, PIECES_CHALLENGE_COUNT - piecesInChallenge)} متبقية`;
    }

    function clearModeTimer() {
        if (modeTimerId !== null) {
            clearInterval(modeTimerId);
            modeTimerId = null;
        }
    }

    function startModeTimer() {
        clearModeTimer();
        updateModeBadge();
        if (mode !== 'timed') return;
        modeTimerId = setInterval(() => {
            updateModeBadge();
            if (Date.now() >= modeDeadline) {
                clearModeTimer();
                triggerGameOver('time');
            }
        }, 250);
    }

    function pauseTimedTimer() {
        if (mode !== 'timed' || timedPausedRemaining !== null) return;
        timedPausedRemaining = Math.max(0, modeDeadline - Date.now());
        clearModeTimer();
    }

    function resumeTimedTimer() {
        if (mode !== 'timed' || timedPausedRemaining === null) return;
        if (menuOpen || !statsDialogEl.classList.contains('hidden') || !modalEl.classList.contains('hidden')) return;
        modeDeadline = Date.now() + timedPausedRemaining;
        timedPausedRemaining = null;
        startModeTimer();
    }

    function vibrate(pattern) {
        if (!hapticsEnabled) return;
        try {
            if (navigator.vibrate) navigator.vibrate(pattern);
        } catch {
            // الاهتزاز اختياري ولا يجب أن يكسر اللعب
        }
    }

    function showAchievementToast(achievement) {
        if (!achievement || !toastEl) return;
        toastTextEl.textContent = `🏆 إنجاز جديد: ${achievement.title}`;
        toastEl.classList.remove('hidden');
        if (toastTimerId) clearTimeout(toastTimerId);
        toastTimerId = setTimeout(() => toastEl.classList.add('hidden'), 3500);
    }

    function applyProgressionResult(result) {
        progression = result.progression;
        saveProgression(progression);
        if (result.newAchievements && result.newAchievements.length > 0) {
            showAchievementToast(result.newAchievements[0]);
        }
        if (result.completedMissions && result.completedMissions.length > 0) {
            announce(`أكملت مهمة اليوم: ${result.completedMissions[0].title}`);
        }
    }

    function spawnClearParticles(cells) {
        if (manualReducedMotion || !particleLayerEl) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        cells.slice(0, 24).forEach(({ row, col, color }) => {
            const cell = cellEls[row * GRID_SIZE + col];
            if (!cell) return;
            const rect = cell.getBoundingClientRect();
            for (let i = 0; i < 3; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.background = COLOR_HEX[color] || '#ffffff';
                particle.style.left = `${rect.left + rect.width / 2 - 4}px`;
                particle.style.top = `${rect.top + rect.height / 2 - 4}px`;
                particleLayerEl.appendChild(particle);
                const angle = Math.random() * Math.PI * 2;
                const distance = 24 + Math.random() * 36;
                const animation = particle.animate([
                    { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
                    {
                        transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 26}px) rotate(${Math.random() * 180 - 90}deg)`,
                        opacity: 0
                    }
                ], { duration: 420 + Math.random() * 180, easing: 'ease-out' });
                animation.onfinish = () => particle.remove();
            }
        });
    }

    // ===== مؤقتات مرتبطة بالجولة =====
    function schedule(fn, delay) {
        const id = setTimeout(() => {
            pendingTimers = pendingTimers.filter(timerId => timerId !== id);
            fn();
        }, delay);
        pendingTimers.push(id);
        return id;
    }

    function clearPendingTimers() {
        pendingTimers.forEach(id => clearTimeout(id));
        pendingTimers = [];
    }

    // ===== السحب والإفلات =====
    const drag = createDragController({
        boardEl,
        size: GRID_SIZE,
        canPlace: (piece, row, col) => canPlace(board, piece, row, col),
        preview: (piece, row, col, isValid) => highlightPreview(cellEls, GRID_SIZE, piece, row, col, isValid),
        clearPreview: () => clearPreviewHighlight(cellEls),
        isBlocked: () => inputLocked || menuOpen || !modalEl.classList.contains('hidden'),
        onDragStart: () => audio.unlock(),
        onDrop: (piece, row, col, slotIndex) => placePiece(piece, row, col, slotIndex)
    });

    // ===== الصينية =====
    function clearTraySlot(index) {
        const slot = traySlots[index];
        if (!slot) return;
        slot.innerHTML = '';
        slot.classList.remove('selected');
        slot.removeAttribute('tabindex');
        slot.removeAttribute('role');
        slot.removeAttribute('aria-label');
    }

    function renderTraySlot(index) {
        const slot = traySlots[index];
        if (!slot) return;

        const piece = tray[index];
        clearTraySlot(index);
        if (!piece) return;

        // الخانة تصبح عنصرًا قابلًا للتركيز حتى يصل إليها قارئ الشاشة ولوحة المفاتيح
        slot.tabIndex = 0;
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', `القطعة ${index + 1}: ${describePiece(piece)}. اضغط Enter للاختيار.`);

        renderPieceInSlot(slot, piece, (pieceEl, currentPiece) => {
            drag.attach(pieceEl, currentPiece, index);
        });
    }

    function randomForTray() {
        return mode === 'daily' && seededRng ? () => seededRng.next() : Math.random;
    }

    function fillTray() {
        const before = tray.slice();
        tray = createPlayableTray(board, tray, { random: randomForTray() });

        tray.forEach((piece, index) => {
            if (piece && piece !== before[index]) renderTraySlot(index);
        });
    }

    // ===== دورة الجولة =====
    function initGame() {
        clearPendingTimers();
        clearModeTimer();
        audio.clearPendingClearSounds();
        gameId += 1;
        inputLocked = false;
        clearValue(STORAGE_KEYS.save);

        board = createEmptyBoard();
        score = 0;
        comboCount = 0;
        undoCount = UNDO_LIMIT;
        undoStack = [];
        rerollLeft = 1;
        piecesInChallenge = 0;
        timedPausedRemaining = null;
        seededRng = mode === 'daily' ? createSeededRng(hashSeedString(todayKey())) : null;
        if (mode === 'timed') modeDeadline = Date.now() + TIMED_MS;
        tray = new Array(TRAY_SLOTS).fill(null);
        clearKeyboardSelection();
        traySlots.forEach((slot, index) => clearTraySlot(index));
        closeModal();

        highScoreEl.textContent = highScore;
        updateScoreUI();
        hideCombo();
        cellEls = renderBoardCells(boardEl, GRID_SIZE);
        syncBoard(cellEls, board, GRID_SIZE);
        fillTray();

        newHighScoreMsg.classList.add('hidden');
        syncUndoButton();
        syncRerollButton();
        startModeTimer();
        const modeAnnouncements = {
            classic: 'جولة جديدة. اختر قطعة بالأرقام 1 إلى 3.',
            daily: 'جولة تحدي اليوم. تسلسل القطع نفسه لكل اللاعبين اليوم. اختر قطعة بالأرقام 1 إلى 3.',
            timed: 'جولة زمنية: لديك 60 ثانية. اختر قطعة بالأرقام 1 إلى 3.',
            pieces: `تحدي ${PIECES_CHALLENGE_COUNT} قطعة. اختر قطعة بالأرقام 1 إلى 3.`
        };
        announce(modeAnnouncements[mode] || modeAnnouncements.classic);
    }

    function launchMode(nextMode) {
        mode = nextMode;
        initGame();
    }

    function placePiece(piece, startRow, startCol, slotIndex) {
        const scoreBefore = score;
        rememberUndoSnapshot();
        // قفل كل إدخال حتى ينتهي فحص نهاية اللعبة المجدول:
        // بدء سحب/وضع جديد قبل الحكم قد يتداخل مع نافذة النهاية.
        inputLocked = true;
        applyPiece(board, piece, startRow, startCol);

        tray[slotIndex] = null;
        clearTraySlot(slotIndex);

        score += scoreForPlacement(piece);
        audio.playPlace();
        vibrate(10);
        syncBoard(cellEls, board, GRID_SIZE);
        updateScoreUI();

        const currentGame = gameId;
        const cleared = clearCompletedLines(board);

        if (cleared.totalLines > 0) {
            comboCount = nextCombo(comboCount, cleared.totalLines);
            score += scoreForClear(cleared.totalLines, comboCount);
            updateScoreUI();
            showCombo(comboCount);
            audio.playClear(cleared.totalLines);
            vibrate([15, 30, 15]);
            spawnClearParticles(cleared.cells);

            // حركة المسح بصرية فقط: المصفوفة صُفّرت بالفعل
            cleared.cells.forEach(({ row, col, color }) => {
                const cell = cellEls[row * GRID_SIZE + col];
                if (!cell) return;
                cell.classList.add('filled', 'clearing');
                cell.dataset.color = color;
            });
        } else {
            comboCount = 0;
            hideCombo();
        }

        if (mode === 'pieces') piecesInChallenge += 1;

        if (tray.every(pieceInSlot => pieceInSlot === null)) {
            fillTray();
        }

        applyProgressionResult(recordPlacement(progression, {
            scoreGain: score - scoreBefore,
            lines: cleared.totalLines,
            combo: comboCount,
            scoreAfter: score
        }));
        updateModeBadge();

        saveGame();
        syncUndoButton();
        syncRerollButton();

        schedule(() => {
            if (currentGame !== gameId) return;
            if (cleared.totalLines > 0) syncBoard(cellEls, board, GRID_SIZE);
            inputLocked = false;
            if (mode === 'pieces' && piecesInChallenge >= PIECES_CHALLENGE_COUNT) {
                triggerGameOver('won');
            } else {
                checkGameOver();
            }
            syncUndoButton();
            syncRerollButton();
        }, cleared.totalLines > 0 ? CLEAR_ANIMATION_MS + 60 : 260);
    }

    // ===== الحفظ والاستعادة =====
    function saveGame() {
        if (!modalEl.classList.contains('hidden')) return;
        writeValue(STORAGE_KEYS.save, encodeSnapshot({
            board, tray, score, comboCount, undoCount,
            rerollLeft,
            mode,
            modeProgress: currentModeProgress(),
            rngState: seededRng ? seededRng.getState() : 0
        }, GRID_SIZE));
    }

    function restoreGame() {
        const saved = decodeSnapshot(readString(STORAGE_KEYS.save, ''), GRID_SIZE);
        if (!saved) return false;

        clearPendingTimers();
        clearModeTimer();
        gameId += 1;
        inputLocked = false;

        board = saved.board;
        tray = saved.tray;
        score = saved.score;
        comboCount = saved.comboCount;
        undoCount = saved.undoCount;
        undoStack = [];
        rerollLeft = saved.rerollLeft;
        mode = saved.mode;
        piecesInChallenge = mode === 'pieces' ? saved.modeProgress : 0;
        seededRng = null;
        if (mode === 'daily') {
            seededRng = createSeededRng(hashSeedString(todayKey()));
            seededRng.setState(saved.rngState);
        }
        if (mode === 'timed') {
            modeDeadline = Date.now() + saved.modeProgress;
        }

        highScoreEl.textContent = highScore;
        updateScoreUI();
        if (comboCount > 1) showCombo(comboCount);
        else hideCombo();

        cellEls = renderBoardCells(boardEl, GRID_SIZE);
        syncBoard(cellEls, board, GRID_SIZE);
        if (tray.some(piece => piece !== null)) {
            tray.forEach((piece, index) => {
                if (piece) renderTraySlot(index);
            });
        } else {
            // لقطة بصينية فارغة (حافة نادرة): الجولة تبقى قابلة للعب بدل قفل صامت
            fillTray();
        }

        closeModal();
        newHighScoreMsg.classList.add('hidden');
        syncUndoButton();
        syncRerollButton();
        startModeTimer();
        return true;
    }

    function checkGameOver() {
        if (!modalEl.classList.contains('hidden')) return;
        if (!tray.some(piece => piece !== null)) return;
        if (anyPieceFits(board, tray)) return;
        triggerGameOver();
    }

    function triggerGameOver(reason = 'lost') {
        clearModeTimer();
        timedPausedRemaining = null;
        clearPreviewHighlight(cellEls);
        clearValue(STORAGE_KEYS.save);
        applyProgressionResult(recordGameOver(progression));
        if (reason === 'won') audio.playClear(4);
        else audio.playGameOver();
        vibrate(reason === 'won' ? [30, 40, 30, 40, 60] : [60, 40, 80]);
        const titleEl = document.getElementById('game-over-title');
        if (titleEl) {
            titleEl.textContent = reason === 'won'
                ? 'أكملت التحدي! 🎉'
                : reason === 'time'
                    ? 'انتهى الوقت!'
                    : 'انتهت اللعبة!';
        }
        finalScoreEl.textContent = score;
        // إبلاغ صفحة King Game بالنتيجة (تعمل فقط داخل إطار الموقع)
        try {
            if (window.parent && window.parent !== window && score > 0) {
                window.parent.postMessage({ channel: 'king', type: 'gameover', score: Math.round(score) }, window.location.origin);
            }
        } catch (_) { /* تجاهل */ }
        hideCombo(); // إخفاء شارة الكومبو عند انتهاء اللعبة

        if (score > highScore) {
            highScore = score;
            writeValue(STORAGE_KEYS.highScore, highScore);
            highScoreEl.textContent = highScore;
            newHighScoreMsg.classList.remove('hidden');
        } else {
            newHighScoreMsg.classList.add('hidden');
        }

        openModal();
        syncUndoButton();
        syncRerollButton();
        const endMessages = {
            won: `أحسنت! أكملت ${PIECES_CHALLENGE_COUNT} قطعة. النتيجة النهائية ${score} نقطة.`,
            time: `انتهى الوقت. النتيجة النهائية ${score} نقطة.`,
            lost: `انتهت اللعبة. النتيجة النهائية ${score} نقطة.`
        };
        announce(endMessages[reason] || endMessages.lost);
    }

    // ===== النافذة المنبثقة: تركيز وحبس =====
    function openModal() {
        lastFocusedElement = document.activeElement;
        if (containerEl) containerEl.inert = true;
        modalEl.classList.remove('hidden');
        modalContentEl.focus();
        document.addEventListener('keydown', onModalKeyDown, true);
    }

    function closeModal() {
        if (modalEl.classList.contains('hidden')) return;
        modalEl.classList.add('hidden');
        document.removeEventListener('keydown', onModalKeyDown, true);
        if (containerEl) containerEl.inert = false;

        const target = lastFocusedElement && lastFocusedElement !== document.body
            ? lastFocusedElement
            : restartBtn;
        if (target && typeof target.focus === 'function') target.focus();
    }

    function getModalFocusable() {
        return Array.from(modalContentEl.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
            .filter(element => !element.disabled && element.offsetParent !== null);
    }

    function onModalKeyDown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            initGame(); // لا توجد حركة ممكنة على لوحة منتهية، فالإغلاق = جولة جديدة
            return;
        }
        if (event.key !== 'Tab') return;

        const focusable = getModalFocusable();
        if (focusable.length === 0) {
            event.preventDefault();
            modalContentEl.focus();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && (document.activeElement === first || document.activeElement === modalContentEl)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    // ===== حالة اختيار لوحة المفاتيح =====
    function selectPieceForKeyboard(slotIndex) {
        const piece = tray[slotIndex];
        if (!piece) {
            announce(`الخانة ${slotIndex + 1} فارغة.`);
            return;
        }

        const placement = findFirstPlacement(board, piece) || { row: 0, col: 0 };
        keyboardSelection = { slotIndex, row: placement.row, col: placement.col };
        renderKeyboardSelection();
        announce(`تم اختيار القطعة ${slotIndex + 1}: ${describePiece(piece)}`);
    }

    function renderKeyboardSelection() {
        if (!keyboardSelection) return;
        const { slotIndex, row, col } = keyboardSelection;
        const piece = tray[slotIndex];
        if (!piece) {
            clearKeyboardSelection();
            return;
        }

        // تحديث التحديد البصري للخانات
        traySlots.forEach((slot, index) => {
            slot.classList.toggle('selected', index === slotIndex);
        });

        const fits = canPlace(board, piece, row, col);
        highlightPreview(cellEls, GRID_SIZE, piece, row, col, fits);
        announce(
            `القطعة ${slotIndex + 1}: ${describePiece(piece)}. الصف ${row + 1} من الأعلى، العمود ${col + 1} من اليمين. ` +
            (fits ? 'اضغط Enter للوضع.' : 'الموضع غير متاح.')
        );
    }

    function moveKeyboardSelection(rowDelta, colDelta) {
        if (!keyboardSelection) return;
        const piece = tray[keyboardSelection.slotIndex];
        if (!piece) return;

        keyboardSelection.row = clamp(keyboardSelection.row + rowDelta, 0, GRID_SIZE - piece.rows);
        keyboardSelection.col = clamp(keyboardSelection.col + colDelta, 0, GRID_SIZE - piece.cols);
        renderKeyboardSelection();
    }

    function clearKeyboardSelection() {
        keyboardSelection = null;
        clearPreviewHighlight(cellEls);
        traySlots.forEach(slot => slot.classList.remove('selected'));
    }

    function commitKeyboardSelection() {
        if (!keyboardSelection) return;
        const { slotIndex, row, col } = keyboardSelection;
        const piece = tray[slotIndex];
        if (!piece) {
            clearKeyboardSelection();
            return;
        }

        if (!canPlace(board, piece, row, col)) {
            announce('لا يمكن الوضع هنا. حرّك بالأسهم أو اضغط Escape للإلغاء.');
            return;
        }

        clearKeyboardSelection();
        placePiece(piece, row, col, slotIndex);
        announce(`تم وضع القطعة. مجموع النقاط ${score}.`);
    }

    function rerollTray() {
        if (inputLocked || !modalEl.classList.contains('hidden')) return;
        if (rerollLeft <= 0) {
            announce('استُهلكت إعادة التوليد في هذه الجولة.');
            return;
        }
        if (!tray.some(piece => piece !== null)) {
            announce('لا توجد قطع لإعادة توليدها.');
            return;
        }

        rerollLeft -= 1;
        clearKeyboardSelection();
        tray = createPlayableTray(board, new Array(TRAY_SLOTS).fill(null), { random: randomForTray() });
        traySlots.forEach((slot, index) => clearTraySlot(index));
        tray.forEach((piece, index) => {
            if (piece) renderTraySlot(index);
        });
        saveGame();
        syncRerollButton();
        announce('تمت إعادة توليد القطع.');
    }

    function undoLastPlacement() {
        if (inputLocked || !modalEl.classList.contains('hidden')) return;
        if (undoCount <= 0 || undoStack.length === 0) {
            announce('لا يوجد تراجع متاح.');
            return;
        }

        const snapshot = undoStack.pop();
        undoCount -= 1;
        board = snapshot.board.map(row => row.slice());
        tray = snapshot.tray.slice();
        score = snapshot.score;
        comboCount = snapshot.comboCount;
        piecesInChallenge = snapshot.piecesInChallenge || 0;

        clearKeyboardSelection();
        audio.clearPendingClearSounds();
        syncBoard(cellEls, board, GRID_SIZE);
        traySlots.forEach((slot, index) => clearTraySlot(index));
        tray.forEach((piece, index) => {
            if (piece) renderTraySlot(index);
        });
        updateScoreUI();
        updateModeBadge();
        if (comboCount > 1) showCombo(comboCount);
        else hideCombo();

        saveGame();
        syncUndoButton();
        syncRerollButton();
        announce(`تم التراجع. النقاط الآن ${score}. المتبقي ${undoCount} من ${UNDO_LIMIT}.`);
    }

    function showHint() {
        if (inputLocked || !modalEl.classList.contains('hidden')) return;

        const best = findBestPlacement(board, tray, { comboCount });
        if (!best) {
            announce('لا توجد حركة متاحة في الصينية الحالية.');
            return;
        }

        keyboardSelection = { slotIndex: best.slotIndex, row: best.row, col: best.col };
        renderKeyboardSelection();
        const effect = best.lines > 0
            ? `سيمسح ${best.lines === 1 ? 'خطًا واحدًا' : `${best.lines} خطوط`} ويمنح ${best.scoreGain} نقطة.`
            : `يمنح ${best.scoreGain} نقطة.`;
        announce(
            `تلميح: ضع القطعة ${best.slotIndex + 1} عند الصف ${best.row + 1} من الأعلى، العمود ${best.col + 1} من اليمين. ${effect} اضغط Enter للوضع.`
        );
    }

    let lastStatsFocusedElement = null;

    function fillStatsList(listEl, items) {
        listEl.textContent = '';
        for (const item of items) {
            const li = document.createElement('li');
            if (item.className) li.className = item.className;
            li.textContent = item.text;
            listEl.appendChild(li);
        }
    }

    function syncSettingsButtons() {
        const level = VOLUME_LEVELS.find(entry => entry.value === soundVolume) || VOLUME_LEVELS[0];
        volumeBtn.textContent = `مستوى الصوت: ${level.label}`;
        motionBtn.textContent = `تقليل الحركة: ${manualReducedMotion ? 'مفعّل' : 'تلقائي'}`;
        hapticsBtn.textContent = `الاهتزاز: ${hapticsEnabled ? 'مفعّل' : 'معطّل'}`;
    }

    function renderStatsDialog() {
        const totals = progression.totals;
        fillStatsList(statsTotalsEl, [
            { text: `الجولات المكتملة: ${totals.games}` },
            { text: `أعلى نتيجة: ${highScore}` },
            { text: `الخطوط الممسوحة: ${totals.lines}` },
            { text: `القطع الموضوعة: ${totals.pieces}` },
            { text: `مجموع النقاط: ${totals.totalScore}` },
            { text: `أعلى كومبو: ×${Math.max(1, totals.bestCombo)}` }
        ]);

        fillStatsList(statsMissionsEl, getDailyMissions(progression).map(mission => ({
            text: `${mission.complete ? '✓' : '○'} ${mission.title} (${mission.progress}/${mission.target})`,
            className: mission.complete ? 'done' : ''
        })));

        fillStatsList(statsAchievementsEl, ACHIEVEMENTS.map(achievement => {
            const unlocked = progression.achievements.includes(achievement.id);
            return {
                text: `${unlocked ? '🏆' : '🔒'} ${achievement.title} — ${achievement.description}`,
                className: unlocked ? 'done' : 'locked'
            };
        }));

        syncSettingsButtons();
    }

    function onStatsKeyDown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            closeStatsDialog();
            return;
        }
        if (event.key !== 'Tab') return;
        const focusable = Array.from(statsDialogEl.querySelectorAll('button'))
            .filter(element => !element.disabled && element.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function openStatsDialog() {
        if (!modalEl.classList.contains('hidden') || !statsDialogEl.classList.contains('hidden')) return;
        renderStatsDialog();
        lastStatsFocusedElement = document.activeElement;
        pauseTimedTimer();
        if (containerEl) containerEl.inert = true;
        statsDialogEl.classList.remove('hidden');
        document.addEventListener('keydown', onStatsKeyDown, true);
        statsCloseBtn.focus();
    }

    function closeStatsDialog() {
        if (statsDialogEl.classList.contains('hidden')) return;
        statsDialogEl.classList.add('hidden');
        document.removeEventListener('keydown', onStatsKeyDown, true);
        if (containerEl) containerEl.inert = menuOpen;
        resumeTimedTimer();
        const target = lastStatsFocusedElement && lastStatsFocusedElement !== document.body
            ? lastStatsFocusedElement
            : statsBtn;
        if (target && typeof target.focus === 'function') target.focus();
    }

    function onMenuKeyDown(event) {
        if (!statsDialogEl.classList.contains('hidden')) return; // الحوار يدير مفاتيحه
        if (event.key === 'Escape' && menuDismissible) {
            event.preventDefault();
            closeMainMenu();
            boardEl.focus();
            announce('عدت إلى الجولة.');
            return;
        }
        if (event.key !== 'Tab') return;
        const focusable = Array.from(menuEl.querySelectorAll('button, summary'))
            .filter(element => !element.disabled && element.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === menuEl)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function openMainMenu(canResume = false, dismissible = false) {
        if (!menuEl.classList.contains('hidden')) return;
        menuOpen = true;
        menuDismissible = dismissible;
        pauseTimedTimer();
        menuBestScoreEl.textContent = highScore;
        menuDailyListEl.textContent = '';
        for (const mission of getDailyMissions(progression)) {
            const item = document.createElement('li');
            item.textContent = `${mission.complete ? '✓' : '○'} ${mission.title}`;
            if (mission.complete) item.className = 'done';
            menuDailyListEl.appendChild(item);
        }
        continueBtn.classList.toggle('hidden', !canResume);
        continueBtn.disabled = !canResume;
        if (containerEl) containerEl.inert = true;
        menuEl.classList.remove('hidden');
        document.addEventListener('keydown', onMenuKeyDown, true);
        (canResume ? continueBtn : newGameBtn).focus();
    }

    function closeMainMenu() {
        if (!menuOpen) return;
        menuEl.classList.add('hidden');
        menuOpen = false;
        menuDismissible = false;
        document.removeEventListener('keydown', onMenuKeyDown, true);
        if (containerEl && statsDialogEl.classList.contains('hidden') && modalEl.classList.contains('hidden')) {
            containerEl.inert = false;
        }
        resumeTimedTimer();
    }

    function continueGame() {
        closeMainMenu();
        checkGameOver();
        if (modalEl.classList.contains('hidden')) boardEl.focus();
        announce('تم استئناف الجولة.');
    }

    function launchFromMenu(nextMode) {
        closeMainMenu();
        launchMode(nextMode);
        boardEl.focus();
    }

    document.addEventListener('keydown', (event) => {
        if (menuOpen) return;
        if (!modalEl.classList.contains('hidden')) return; // النافذة تدير مفاتيحها
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (inputLocked) return; // لا إدخال جديدًا حتى ينتهي فحص الجولة

        if (event.key >= '1' && event.key <= '3') {
            event.preventDefault();
            selectPieceForKeyboard(Number(event.key) - 1);
            return;
        }

        const focusedSlot = document.activeElement && document.activeElement.closest
            ? document.activeElement.closest('.piece-slot')
            : null;
        const focusedIndex = focusedSlot ? Number(focusedSlot.dataset.slot) : -1;

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (keyboardSelection && (focusedIndex === -1 || focusedIndex === keyboardSelection.slotIndex)) {
                commitKeyboardSelection();
            } else if (focusedIndex >= 0) {
                selectPieceForKeyboard(focusedIndex);
            } else if (document.activeElement && document.activeElement.id === 'game-board') {
                const firstOccupied = tray.findIndex(piece => piece !== null);
                if (firstOccupied >= 0) selectPieceForKeyboard(firstOccupied);
                else announce('لا توجد قطع متاحة.');
            }
            return;
        }

        if (!keyboardSelection) return;

        // الواجهة RTL: العمود الأول يظهر يمينًا
        const horizontalSign = document.documentElement.dir === 'rtl' ? -1 : 1;
        const moves = {
            ArrowUp: [-1, 0],
            ArrowDown: [1, 0],
            ArrowRight: [0, horizontalSign],
            ArrowLeft: [0, -horizontalSign]
        };

        if (moves[event.key]) {
            event.preventDefault();
            moveKeyboardSelection(moves[event.key][0], moves[event.key][1]);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            clearKeyboardSelection();
            announce('تم إلغاء الاختيار.');
        }
    });

    // تقليل الحركة يُدار بالكامل في CSS عبر @media (prefers-reduced-motion)

    // ===== النقاط والكومبو =====
    function updateScoreUI() {
        scoreEl.textContent = score;
        if (score > highScore) {
            highScore = score;
            highScoreEl.textContent = highScore;
            // اكتب فورًا: الرقم القياسي الجديد يجب أن ينجو من إغلاق التبويب أثناء الجولة
            writeValue(STORAGE_KEYS.highScore, highScore);
        }
    }

    function showCombo(count) {
        comboCount = count;
        if (count > 1) {
            comboCountEl.textContent = count;
            comboDisplayEl.classList.remove('hidden');
        } else {
            comboDisplayEl.classList.add('hidden');
        }
    }

    function hideCombo() {
        comboDisplayEl.classList.add('hidden');
    }

    // ===== الثيمات =====
    function applyTheme(theme) {
        const html = document.documentElement;
        html.classList.remove('light-theme', 'high-contrast');
        if (theme === 'light') html.classList.add('light-theme');
        if (theme === 'high-contrast') html.classList.add('high-contrast');
        writeValue(STORAGE_KEYS.theme, theme);
    }

    applyTheme(readString(STORAGE_KEYS.theme, 'dark'));

    // تجاهل النقر المزدوج السريع على أزرار إعادة التشغيل (350ms)
    let lastRestartAt = 0;

    function allowRestartAction(event) {
        const now = Date.now();
        if (now - lastRestartAt < 350) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return false;
        }
        lastRestartAt = now;
        return true;
    }

    // ===== الأزرار =====
    restartBtn.addEventListener('click', (event) => {
        if (allowRestartAction(event)) initGame();
    });
    playAgainBtn.addEventListener('click', (event) => {
        if (allowRestartAction(event)) initGame();
    });

    undoBtn.addEventListener('click', undoLastPlacement);
    hintBtn.addEventListener('click', showHint);
    continueBtn.addEventListener('click', continueGame);
    newGameBtn.addEventListener('click', () => launchFromMenu('classic'));
    menuEl.querySelectorAll('[data-menu-mode]').forEach(button => {
        button.addEventListener('click', () => launchFromMenu(button.dataset.menuMode));
    });
    menuStatsBtn.addEventListener('click', openStatsDialog);
    menuHomeBtn.addEventListener('click', () => {
        closeStatsDialog();
        openMainMenu(true, true);
    });
    gameoverMenuBtn.addEventListener('click', () => {
        closeModal();
        openMainMenu(false, false);
    });
    rerollBtn.addEventListener('click', rerollTray);
    statsBtn.addEventListener('click', openStatsDialog);
    statsCloseBtn.addEventListener('click', closeStatsDialog);
    statsDialogEl.addEventListener('click', (event) => {
        if (event.target === statsDialogEl) closeStatsDialog();
    });
    statsDialogEl.querySelectorAll('[data-mode]').forEach(button => {
        button.addEventListener('click', () => {
            const nextMode = button.dataset.mode;
            closeStatsDialog();
            launchMode(nextMode);
        });
    });

    volumeBtn.addEventListener('click', () => {
        const currentIndex = Math.max(0, VOLUME_LEVELS.findIndex(level => level.value === soundVolume));
        const next = VOLUME_LEVELS[(currentIndex + 1) % VOLUME_LEVELS.length];
        soundVolume = next.value;
        audio.setVolume(soundVolume);
        writeValue(STORAGE_KEYS.volume, String(soundVolume));
        syncSettingsButtons();
        if (soundEnabled) audio.unlock();
        announce(`مستوى الصوت: ${next.label}.`);
    });

    motionBtn.addEventListener('click', () => {
        manualReducedMotion = !manualReducedMotion;
        document.documentElement.classList.toggle('reduce-motion', manualReducedMotion);
        writeValue(STORAGE_KEYS.motion, manualReducedMotion ? 'reduce' : 'auto');
        syncSettingsButtons();
        announce(manualReducedMotion ? 'تقليل الحركة مفعّل.' : 'تقليل الحركة تلقائي حسب النظام.');
    });

    hapticsBtn.addEventListener('click', () => {
        hapticsEnabled = !hapticsEnabled;
        writeValue(STORAGE_KEYS.haptics, hapticsEnabled ? 'on' : 'off');
        syncSettingsButtons();
        if (hapticsEnabled) vibrate(25);
        announce(hapticsEnabled ? 'الاهتزاز مفعّل.' : 'الاهتزاز معطّل.');
    });

    document.documentElement.classList.toggle('reduce-motion', manualReducedMotion);
    syncSettingsButtons();

    themeBtn.addEventListener('click', () => {
        const current = readString(STORAGE_KEYS.theme, 'dark');
        const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
        applyTheme(next);
        announce(`المظهر: ${THEME_LABELS[next]}.`);
    });

    function syncSoundButton() {
        soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
        soundBtn.setAttribute('aria-pressed', String(soundEnabled));
        soundBtn.setAttribute('aria-label', soundEnabled ? 'إيقاف الصوت' : 'تشغيل الصوت');
    }

    soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        syncSoundButton();
        writeValue(STORAGE_KEYS.sound, soundEnabled ? 'on' : 'off');
        if (soundEnabled) audio.unlock();
        announce(soundEnabled ? 'الصوت مفعّل.' : 'الصوت مكتوم.');
    });

    syncSoundButton();

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // غياب PWA لا يجب أن يؤثر على اللعب
        });
    }

    // الحفظ عند مغادرة الصفحة أو إخفاء التبويب (مغادرة الهاتف مثلًا)
    window.addEventListener('pagehide', saveGame);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') saveGame();
    });

    // وراء القائمة الرئيسية: جولة مستعادة إن وُجدت، وإلا جديدة جاهزة للمتابعة الفورية
    const restoredAtBoot = restoreGame();
    if (!restoredAtBoot) initGame();
    openMainMenu(restoredAtBoot, restoredAtBoot);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
} else {
    boot();
}
