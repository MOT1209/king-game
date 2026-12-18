/**
 * التقدم المحلي: إحصائيات تراكمية ومهام يومية وإنجازات.
 * دوال نقية تقريبًا (تأخذ التاريخ صراحة) + تحميل/حفظ عبر storage.js.
 * لا بيانات خارج الجهاز إطلاقًا.
 */

import { STORAGE_KEYS, readString, writeValue } from './storage.js';

export const ACHIEVEMENTS = [
    { id: 'first-line', title: 'أول مسح', description: 'امسح خطًا كاملًا للمرة الأولى' },
    { id: 'double-clear', title: 'ضربة مزدوجة', description: 'امسح خطين أو أكثر بوضع قطعة واحدة' },
    { id: 'combo-3', title: 'سلسلة نارية', description: 'حقق كومبو ×3' },
    { id: 'combo-5', title: 'لا يُوقف', description: 'حقق كومبو ×5' },
    { id: 'line-runner', title: 'حصّاد الخطوط', description: 'امسح 25 خطًا في المجموع' },
    { id: 'centurion', title: 'مئة قطعة', description: 'ضع 100 قطعة في المجموع' },
    { id: 'high-roller', title: 'جامع النقاط', description: 'اجمع 10000 نقطة في المجموع' },
    { id: 'survivor', title: 'مثابر', description: 'أكمل 10 جولات' }
];

const MISSION_POOL = [
    { id: 'lines-5', kind: 'lines', target: 5, title: 'امسح 5 خطوط اليوم' },
    { id: 'lines-12', kind: 'lines', target: 12, title: 'امسح 12 خطًا اليوم' },
    { id: 'score-1000', kind: 'gameScore', target: 1000, title: 'حقق 1000 نقطة في جولة واحدة اليوم' },
    { id: 'score-2500', kind: 'gameScore', target: 2500, title: 'حقق 2500 نقطة في جولة واحدة اليوم' },
    { id: 'pieces-25', kind: 'pieces', target: 25, title: 'ضع 25 قطعة اليوم' },
    { id: 'pieces-45', kind: 'pieces', target: 45, title: 'ضع 45 قطعة اليوم' },
    { id: 'combo-3', kind: 'combo', target: 3, title: 'اصنع كومبو ×3 اليوم' },
    { id: 'combo-4', kind: 'combo', target: 4, title: 'اصنع كومبو ×4 اليوم' }
];

function nonNegativeInt(value) {
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

export function todayKey(date = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** ثلاث مهام حتمية لليوم المعطى — نفسها لكل لاعب في اليوم نفسه. */
export function dailyMissionsFor(dateKey) {
    const [year, month, day] = dateKey.split('-').map(Number);
    const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
    const start = ((dayNumber % MISSION_POOL.length) + MISSION_POOL.length) % MISSION_POOL.length;
    return [0, 3, 6].map(offset => MISSION_POOL[(start + offset) % MISSION_POOL.length]);
}

export function createDefaultProgression(dateKey = todayKey()) {
    return {
        version: 1,
        totals: { games: 0, lines: 0, pieces: 0, totalScore: 0, bestCombo: 0, bestLinesInOnePlacement: 0 },
        achievements: [],
        daily: {
            date: dateKey,
            missionIds: dailyMissionsFor(dateKey).map(mission => mission.id),
            progress: {}
        }
    };
}

function clone(value) {
    return JSON.parse(JSON.stringify(value));
}

function ensureDaily(progression, dateKey) {
    if (!progression.daily || progression.daily.date !== dateKey) {
        progression.daily = createDefaultProgression(dateKey).daily;
    }
    if (!Array.isArray(progression.daily.missionIds) || progression.daily.missionIds.length === 0) {
        progression.daily.missionIds = dailyMissionsFor(dateKey).map(mission => mission.id);
    }
    if (!progression.daily.progress || typeof progression.daily.progress !== 'object') {
        progression.daily.progress = {};
    }
    return progression;
}

function evaluateAchievements(progression) {
    const totals = progression.totals;
    const conditions = {
        'first-line': totals.lines >= 1,
        'double-clear': totals.bestLinesInOnePlacement >= 2,
        'combo-3': totals.bestCombo >= 3,
        'combo-5': totals.bestCombo >= 5,
        'line-runner': totals.lines >= 25,
        'centurion': totals.pieces >= 100,
        'high-roller': totals.totalScore >= 10000,
        'survivor': totals.games >= 10
    };
    const newly = [];
    for (const achievement of ACHIEVEMENTS) {
        if (conditions[achievement.id] && !progression.achievements.includes(achievement.id)) {
            progression.achievements.push(achievement.id);
            newly.push(achievement);
        }
    }
    return newly;
}

function isMissionComplete(progression, mission) {
    return (progression.daily.progress[mission.id] || 0) >= mission.target;
}

/**
 * يسجل وضع قطعة واحدة. يعيد { progression, newAchievements, completedMissions }.
 * scoreAfter هو مجموع نقاط الجولة الحالية بعد هذا الوضع.
 */
export function recordPlacement(progression, { scoreGain = 0, lines = 0, combo = 0, scoreAfter = 0 } = {}, dateKey = todayKey()) {
    const next = ensureDaily(clone(progression), dateKey);
    const completedBefore = new Set(
        dailyMissionsFor(dateKey).filter(m => isMissionComplete(next, m)).map(m => m.id)
    );

    next.totals.pieces += 1;
    next.totals.lines += nonNegativeInt(lines);
    next.totals.totalScore += nonNegativeInt(scoreGain);
    next.totals.bestCombo = Math.max(next.totals.bestCombo, nonNegativeInt(combo));
    next.totals.bestLinesInOnePlacement = Math.max(next.totals.bestLinesInOnePlacement, nonNegativeInt(lines));

    for (const mission of dailyMissionsFor(dateKey)) {
        const current = next.daily.progress[mission.id] || 0;
        let value = current;
        if (mission.kind === 'lines') value = current + nonNegativeInt(lines);
        else if (mission.kind === 'pieces') value = current + 1;
        else if (mission.kind === 'gameScore') value = Math.max(current, nonNegativeInt(scoreAfter));
        else if (mission.kind === 'combo') value = Math.max(current, nonNegativeInt(combo));
        next.daily.progress[mission.id] = value;
    }

    const newAchievements = evaluateAchievements(next);
    const completedMissions = dailyMissionsFor(dateKey)
        .filter(m => isMissionComplete(next, m) && !completedBefore.has(m.id));

    return { progression: next, newAchievements, completedMissions };
}

/** يسجل نهاية جولة. totalScore يُحتسب من أوضاع القطع فلا يُضاف هنا مجددًا. */
export function recordGameOver(progression, dateKey = todayKey()) {
    const next = ensureDaily(clone(progression), dateKey);
    next.totals.games += 1;
    const newAchievements = evaluateAchievements(next);
    return { progression: next, newAchievements };
}

/** مهام اليوم مع التقدم الحالي وحالة الاكتمال، جاهزة للعرض. */
export function getDailyMissions(progression, dateKey = todayKey()) {
    const ensured = ensureDaily(clone(progression), dateKey);
    return dailyMissionsFor(dateKey).map(mission => ({
        ...mission,
        progress: Math.min(ensured.daily.progress[mission.id] || 0, mission.target),
        complete: isMissionComplete(ensured, mission)
    }));
}

function sanitize(raw, dateKey) {
    const fallback = createDefaultProgression(dateKey);
    if (!raw || typeof raw !== 'object' || raw.version !== 1) return fallback;

    const totals = raw.totals && typeof raw.totals === 'object' ? raw.totals : {};
    const knownIds = new Set(ACHIEVEMENTS.map(a => a.id));
    const achievements = Array.isArray(raw.achievements)
        ? raw.achievements.filter(id => knownIds.has(id))
        : [];

    const progression = {
        version: 1,
        totals: {
            games: nonNegativeInt(totals.games),
            lines: nonNegativeInt(totals.lines),
            pieces: nonNegativeInt(totals.pieces),
            totalScore: nonNegativeInt(totals.totalScore),
            bestCombo: nonNegativeInt(totals.bestCombo),
            bestLinesInOnePlacement: nonNegativeInt(totals.bestLinesInOnePlacement)
        },
        achievements,
        daily: fallback.daily
    };

    if (raw.daily && raw.daily.date === dateKey) {
        const progress = {};
        const source = raw.daily.progress && typeof raw.daily.progress === 'object' ? raw.daily.progress : {};
        for (const mission of dailyMissionsFor(dateKey)) {
            progress[mission.id] = nonNegativeInt(source[mission.id]);
        }
        progression.daily = {
            date: dateKey,
            missionIds: dailyMissionsFor(dateKey).map(mission => mission.id),
            progress
        };
    }

    return progression;
}

export function loadProgression(dateKey = todayKey()) {
    try {
        return sanitize(JSON.parse(readString(STORAGE_KEYS.progression, '')), dateKey);
    } catch {
        return createDefaultProgression(dateKey);
    }
}

export function saveProgression(progression) {
    writeValue(STORAGE_KEYS.progression, JSON.stringify(progression));
}
