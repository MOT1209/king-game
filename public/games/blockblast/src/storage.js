/**
 * التخزين المحلي — كل الوصول إلى localStorage محصور هنا ومحمي من الأخطاء
 * (وضع التصفح الخاص أو تعطيل التخزين لا يكسر اللعبة).
 */

export const STORAGE_KEYS = {
    highScore: 'block_blast_highscore',
    theme: 'block_theme',
    sound: 'block_sound',
    save: 'block_blast_save',
    progression: 'block_blast_progression_v1',
    volume: 'block_volume',
    motion: 'block_motion',
    haptics: 'block_haptics'
};

export function readString(key, fallback = '') {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

export function readNumber(key, fallback = 0) {
    try {
        const parsed = parseInt(localStorage.getItem(key), 10);
        return Number.isFinite(parsed) ? parsed : fallback;
    } catch (error) {
        return fallback;
    }
}

export function writeValue(key, value) {
    try {
        localStorage.setItem(key, String(value));
    } catch (error) {
        // التخزين غير متاح: نتجاهل بهدوء، اللعبة تعمل بلا حفظ
    }
}

export function clearValue(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        // تجاهل: لا شيء لفعله إن كان التخزين معطّلًا
    }
}
