"""Renders the five Bike Racing 3D world loops (mono, seamless) as WAV files.

Each loop is a whole number of bars; the reverb/delay tail past the end is folded back onto the start,
so the loop repeats without a click or a gap.
"""
import sys
import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def env_adsr(n, a, d, s, r, sr=SR):
    a, d, r = int(a * sr), int(d * sr), int(r * sr)
    a = max(a, 1); d = max(d, 1); r = max(r, 1)
    sus = max(n - a - d - r, 0)
    e = np.concatenate([
        np.linspace(0, 1, a, endpoint=False),
        np.linspace(1, s, d, endpoint=False),
        np.full(sus, s),
        np.linspace(s, 0, r),
    ])
    return e[:n] if len(e) >= n else np.pad(e, (0, n - len(e)))


def onepole_lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    b = 1 - a
    for i in range(len(x)):
        acc = b * x[i] + a * acc
        y[i] = acc
    return y


def lp(x, cutoff, passes=2):
    # fast vectorised-ish one-pole via scipy if present
    try:
        from scipy.signal import lfilter
        a = np.exp(-2 * np.pi * cutoff / SR)
        for _ in range(passes):
            x = lfilter([1 - a], [1, -a], x)
        return x
    except ImportError:
        for _ in range(passes):
            x = onepole_lp(x, cutoff)
        return x


def hp(x, cutoff):
    return x - lp(x, cutoff, 1)


def osc(kind, f, n, phase=0.0, detune=0.0):
    t = np.arange(n) / SR
    ph = 2 * np.pi * f * (1 + detune) * t + phase
    if kind == 'sine':
        return np.sin(ph)
    if kind == 'tri':
        return 2 / np.pi * np.arcsin(np.sin(ph))
    if kind == 'saw':
        # band-limited-ish saw: sum of harmonics under 8 kHz
        out = np.zeros(n)
        k = 1
        while f * k < 8000 and k < 40:
            out += np.sin(ph * k) / k
            k += 1
        return out * (2 / np.pi)
    if kind == 'square':
        out = np.zeros(n)
        k = 1
        while f * k < 8000 and k < 40:
            out += np.sin(ph * k) / k
            k += 2
        return out * (4 / np.pi)
    raise ValueError(kind)


class Track:
    def __init__(self, bpm, bars, beats=4):
        self.bpm = bpm
        self.beat = 60 / bpm
        self.length = int(round(bars * beats * self.beat * SR))
        self.buf = np.zeros(self.length + SR * 6)

    def add(self, start_beat, sig, gain=1.0):
        i = int(round(start_beat * self.beat * SR))
        j = i + len(sig)
        self.buf[i:j] += sig * gain

    def note(self, start_beat, dur_beats, n, kind='tri', gain=0.2, a=0.01, d=0.1, s=0.7, r=0.2, cutoff=None, detune=0.0):
        nlen = int((dur_beats * self.beat + r) * SR)
        f = midi(n)
        # mix balance: phone speakers lose the low end, so lows are kept modest and the tune carries
        if n < 50:
            gain *= 0.4
        elif n >= 70:
            gain *= 1.8
        sig = osc(kind, f, nlen)
        if detune:
            sig = 0.5 * sig + 0.5 * osc(kind, f, nlen, 1.3, detune)
        sig *= env_adsr(nlen, a, d, s, r)
        if cutoff:
            sig = lp(sig, cutoff)
        self.add(start_beat, sig, gain)

    def pluck(self, start_beat, n, gain=0.25, decay=0.996, bright=0.5):
        f = midi(n)
        period = int(SR / f)
        nlen = int(SR * 1.6)
        noise = rng.uniform(-1, 1, period)
        noise = lp(noise, 1500 + bright * 5000, 1)
        out = np.zeros(nlen)
        out[:period] = noise
        for i in range(period + 1, nlen):
            out[i] = decay * 0.5 * (out[i - period] + out[i - period - 1])
        self.add(start_beat, out * env_adsr(nlen, 0.001, 0.2, 0.6, 0.6), gain * 1.5)

    def bell(self, start_beat, n, gain=0.15, dur=2.5):
        nlen = int(SR * dur)
        t = np.arange(nlen) / SR
        f = midi(n)
        mod = np.sin(2 * np.pi * f * 3.5 * t) * 2.2 * np.exp(-t * 3)
        sig = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 2.2)
        self.add(start_beat, sig, gain * 2)

    def kick(self, start_beat, gain=0.6):
        nlen = int(SR * 0.4)
        t = np.arange(nlen) / SR
        f = 45 + 90 * np.exp(-t * 30)
        ph = 2 * np.pi * np.cumsum(f) / SR
        sig = np.sin(ph) * np.exp(-t * 9)
        click = hp(rng.uniform(-1, 1, nlen), 2000) * np.exp(-t * 200) * 0.25
        self.add(start_beat, sig + click, gain * 0.5)

    def snare(self, start_beat, gain=0.25):
        nlen = int(SR * 0.25)
        t = np.arange(nlen) / SR
        nz = hp(rng.uniform(-1, 1, nlen), 1500) * np.exp(-t * 18)
        body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25)
        self.add(start_beat, nz * 0.8 + body * 0.5, gain)

    def hat(self, start_beat, gain=0.06, open_=False):
        nlen = int(SR * (0.25 if open_ else 0.06))
        t = np.arange(nlen) / SR
        nz = hp(rng.uniform(-1, 1, nlen), 7000) * np.exp(-t * (14 if open_ else 60))
        self.add(start_beat, nz, gain)

    def drum(self, start_beat, gain=0.3, pitch=110):
        # frame drum / doumbek
        nlen = int(SR * 0.35)
        t = np.arange(nlen) / SR
        f = pitch * (1 + 0.4 * np.exp(-t * 40))
        ph = 2 * np.pi * np.cumsum(f) / SR
        sig = np.sin(ph) * np.exp(-t * 11) + lp(rng.uniform(-1, 1, nlen), 2500, 1) * np.exp(-t * 40) * 0.3
        self.add(start_beat, sig, gain)

    def pad(self, start_beat, dur_beats, notes, gain=0.06, kind='saw', cutoff=1400, a=0.8, r=1.2):
        for n in notes:
            self.note(start_beat, dur_beats, n, kind=kind, gain=gain * 2, a=a, d=0.5, s=0.85, r=r, cutoff=cutoff, detune=0.004)

    def render(self, reverb=0.25, delay_beats=0.0, delay_fb=0.0, delay_mix=0.0):
        x = self.buf.copy()
        if delay_beats and delay_mix:
            dl = int(delay_beats * self.beat * SR)
            y = np.zeros_like(x)
            y[dl:] = x[:-dl]
            acc = y.copy()
            for _ in range(5):
                y2 = np.zeros_like(y)
                y2[dl:] = y[:-dl] * delay_fb
                y = lp(y2, 3000, 1)
                acc += y
            x = x + acc * delay_mix
        if reverb:
            # small Schroeder-style reverb from damped comb echoes
            wet = np.zeros_like(x)
            for ms, g in [(29.7, 0.78), (37.1, 0.76), (41.1, 0.74), (43.7, 0.72)]:
                d = int(ms / 1000 * SR)
                c = np.zeros_like(x)
                try:
                    from scipy.signal import lfilter
                    a = np.zeros(d + 1); a[0] = 1; a[d] = -g
                    c = lfilter([1], a, x)
                except ImportError:
                    pass
                wet += c
            wet = lp(wet / 4, 4500, 1)
            x = x * (1 - reverb * 0.4) + wet * reverb * 0.5
        x = hp(x, 40)
        x = lp(x, 11000, 1)
        # fold the tail onto the start for a seamless loop
        L = self.length
        out = x[:L].copy()
        tail = x[L:]
        out[:len(tail)] += tail[:L]
        peak = np.max(np.abs(out)) or 1
        out = np.tanh(out / peak * 1.1) / np.tanh(1.1) * 0.89
        return out


def night():
    tr = Track(92, 8)
    prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [55, 60, 64]), (55, [55, 59, 62])]  # Am F C G
    for bar in range(8):
        root, ch = prog[bar % 4]
        b0 = bar * 4
        tr.pad(b0, 4, [n + 12 for n in ch], gain=0.035, cutoff=1100)
        tr.note(b0, 1.5, root - 12, 'sine', 0.32, a=0.01, r=0.1)
        tr.note(b0 + 2, 1.5, root - 12, 'sine', 0.28, a=0.01, r=0.1)
        tr.note(b0 + 3.5, 0.5, root - 5, 'sine', 0.2, a=0.01, r=0.1)
        arp = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[1] + 24]
        for i in range(8):
            tr.note(b0 + i * 0.5, 0.4, arp[i % 4], 'tri', 0.05, a=0.005, d=0.15, s=0.3, r=0.15)
        tr.kick(b0, 0.5); tr.kick(b0 + 2.5, 0.35)
        tr.snare(b0 + 1, 0.12); tr.snare(b0 + 3, 0.12)
        for i in range(8):
            tr.hat(b0 + i * 0.5 + 0.25 * (i % 2 == 1) * 0, 0.035 if i % 2 else 0.02)
    return tr.render(reverb=0.35, delay_beats=0.75, delay_fb=0.35, delay_mix=0.25)


def desert():
    tr = Track(100, 8)
    # E Phrygian dominant: E F G# A B C D
    scale = [52, 53, 56, 57, 59, 60, 62, 64, 65, 68, 69, 71]
    tr.note(0, 32, 40, 'saw', 0.05, a=1.0, r=1.5, cutoff=500)  # drone
    tr.note(0, 32, 47, 'saw', 0.03, a=1.0, r=1.5, cutoff=600)
    melody = [7, 8, 9, 8, 7, 5, 4, 5, 7, 4, 3, 2, 1, 2, 0, None]
    for bar in range(8):
        b0 = bar * 4
        for i, beat in enumerate([0, 1.5, 2, 3]):
            tr.drum(b0 + beat, 0.38 if i == 0 else 0.22, 95 if i % 2 == 0 else 150)
        tr.drum(b0 + 3.5, 0.12, 220)
        for i in range(2):
            m = melody[(bar * 2 + i) % len(melody)]
            if m is not None:
                tr.pluck(b0 + i * 2, scale[m] + 12, 0.22, decay=0.997)
                tr.pluck(b0 + i * 2 + 0.75, scale[(m + 2) % len(scale)] + 12, 0.12, decay=0.995)
        tr.note(b0, 0.9, 40, 'sine', 0.3, r=0.1)
        tr.note(b0 + 2, 0.9, 40, 'sine', 0.22, r=0.1)
        tr.hat(b0 + 1, 0.025); tr.hat(b0 + 3, 0.025)
    return tr.render(reverb=0.4, delay_beats=0.75, delay_fb=0.3, delay_mix=0.2)


def neon():
    tr = Track(118, 8)
    prog = [(53, [53, 56, 60]), (49, [49, 53, 56]), (56, [56, 60, 63]), (51, [51, 55, 58])]  # Fm Db Ab Eb
    for bar in range(8):
        root, ch = prog[bar % 4]
        b0 = bar * 4
        tr.pad(b0, 4, [n + 12 for n in ch], gain=0.03, cutoff=1800, a=0.3, r=0.6)
        for i in range(8):
            tr.note(b0 + i * 0.5, 0.35, root - 12 + (12 if i % 4 == 3 else 0), 'saw', 0.09, a=0.003, d=0.12, s=0.4, r=0.05, cutoff=700)
        for i in range(16):
            n = ch[(i * 2) % 3] + 24 + (12 if i % 8 == 7 else 0)
            tr.note(b0 + i * 0.25, 0.2, n, 'square', 0.018, a=0.002, d=0.08, s=0.2, r=0.05, cutoff=2600)
        for k in range(4):
            tr.kick(b0 + k, 0.55)
        tr.snare(b0 + 1, 0.2); tr.snare(b0 + 3, 0.2)
        for i in range(8):
            tr.hat(b0 + i * 0.5 + 0.5 * 0, 0.03 if i % 2 else 0.015, open_=(i % 2 == 1))
    return tr.render(reverb=0.3, delay_beats=0.75, delay_fb=0.4, delay_mix=0.25)


def ice():
    tr = Track(84, 8)
    prog = [[50, 54, 57, 61], [55, 59, 62, 66], [47, 50, 54, 57], [52, 56, 59, 64]]  # Dmaj7 Gmaj7 Bm7 E
    bells = [74, 78, 81, 76, 73, 78, 74, 71]
    for bar in range(8):
        ch = prog[bar % 4]
        b0 = bar * 4
        tr.pad(b0, 4, [n + 12 for n in ch], gain=0.03, kind='tri', cutoff=2200, a=1.2, r=1.5)
        tr.note(b0, 3.8, ch[0] - 12, 'sine', 0.22, a=0.3, r=0.6)
        tr.bell(b0, bells[bar], 0.12)
        tr.bell(b0 + 1.5, bells[(bar + 3) % 8] - 12, 0.07)
        tr.bell(b0 + 2.5, bells[(bar + 5) % 8], 0.06)
        for i in range(8):
            tr.hat(b0 + i * 0.5, 0.012 if i % 2 else 0.02)
    return tr.render(reverb=0.55, delay_beats=0.75, delay_fb=0.45, delay_mix=0.35)


def space():
    tr = Track(80, 8)
    prog = [[48, 51, 55, 58, 62], [44, 48, 51, 55, 58], [46, 50, 53, 57, 60], [43, 47, 50, 53, 58]]  # Cm9 Abmaj7 Bb Gm-ish
    for bar in range(8):
        ch = prog[bar % 4]
        b0 = bar * 4
        tr.pad(b0, 4, ch[1:], gain=0.03, cutoff=900, a=1.5, r=2.0)
        tr.note(b0, 3.9, ch[0] - 12, 'sine', 0.3, a=0.5, r=0.8)
        for i in range(6):
            n = ch[(i * 2) % 5] + 24
            tr.note(b0 + i * (4 / 6), 0.5, n, 'tri', 0.04, a=0.01, d=0.3, s=0.2, r=0.4)
        tr.kick(b0, 0.35)
        tr.kick(b0 + 2.75, 0.2)
    return tr.render(reverb=0.6, delay_beats=1.0, delay_fb=0.5, delay_mix=0.4)


if __name__ == '__main__':
    import wave
    out_dir = sys.argv[1]
    for name, fn in [('night', night), ('desert', desert), ('neon', neon), ('ice', ice), ('space', space)]:
        y = fn()
        pcm = (y * 32767).astype('<i2')
        with wave.open(f'{out_dir}/{name}.wav', 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes(pcm.tobytes())
        print(name, round(len(y) / SR, 1), 's')
