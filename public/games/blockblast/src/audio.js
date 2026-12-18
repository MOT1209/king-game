/**
 * محرك الأصوات (Web Audio API).
 * يُنشأ السياق عند أول إيماءة مستخدم (شرط iOS)، ولا يُنشأ أصلًا إذا كان الصوت مغلقًا.
 */

export function createAudioEngine({ isEnabled, volume = 1 }) {
    const AudioContextClass = typeof window !== 'undefined'
        ? (window.AudioContext || window.webkitAudioContext)
        : null;
    let context = null;
    let masterGain = null;
    let currentVolume = Math.min(1, Math.max(0, volume));
    let isAudioUnlocked = false;
    let pendingSoundTimeouts = [];

    function setVolume(value) {
        currentVolume = Math.min(1, Math.max(0, value));
        if (masterGain && context) {
            masterGain.gain.setValueAtTime(currentVolume, context.currentTime);
        }
    }

    function unlock() {
        isAudioUnlocked = true;
        if (!isEnabled() || !AudioContextClass) return;
        try {
            if (!context) {
                context = new AudioContextClass();
                masterGain = context.createGain();
                masterGain.gain.value = currentVolume;
                masterGain.connect(context.destination);
            }
            if (context.state === 'suspended') context.resume();
        } catch (error) {
            // الصوت اختياري: أي رفض من المتصفح لا يجب أن يكسر اللعب أو يطبع أخطاء
        }
    }

    function tone(freq, type, duration, gainValue = 0.1) {
        if (!isEnabled() || !context) return;
        try {
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, context.currentTime);
            gain.gain.setValueAtTime(gainValue, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
            osc.connect(gain);
            if (masterGain) gain.connect(masterGain);
            else gain.connect(context.destination);
            osc.start();
            osc.stop(context.currentTime + duration);
        } catch (error) {
            // تجاهل صامت: الصوت تحسين اختياري وليس شرط تشغيل
        }
    }

    function playPlace() {
        unlock();
        tone(400, 'sine', 0.1, 0.15);
    }

    function scheduleSound(fn, delay) {
        const id = setTimeout(() => {
            pendingSoundTimeouts = pendingSoundTimeouts.filter(timerId => timerId !== id);
            fn();
        }, delay);
        pendingSoundTimeouts.push(id);
        return id;
    }

    function playClear(lines) {
        unlock();
        const baseFreq = 523.25; // C5
        const notes = [0, 4, 7, 12, 16];
        const limitedLines = Math.min(lines, 4);
        // ألغِ أي أصوات مسح معلّقة من حركة سابقة
        clearPendingClearSounds();
        for (let i = 0; i <= limitedLines + 1; i++) {
            scheduleSound(() => {
                const note = notes[i % notes.length];
                tone(baseFreq * Math.pow(2, note / 12), 'triangle', 0.15, 0.2);
            }, i * 60);
        }
    }

    function playGameOver() {
        unlock();
        clearPendingClearSounds();
        [400, 350, 300, 250].forEach((freq, index) => {
            scheduleSound(() => tone(freq, 'sawtooth', 0.25, 0.15), index * 150);
        });
    }

    function clearPendingClearSounds() {
        pendingSoundTimeouts.forEach(id => clearTimeout(id));
        pendingSoundTimeouts = [];
    }

    return { unlock, setVolume, playPlace, playClear, playGameOver, clearPendingClearSounds };
}
