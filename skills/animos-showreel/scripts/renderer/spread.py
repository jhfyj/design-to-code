"""Search column orders/offsets for the Totem Wall so no source is visible twice at once.

Mirrors the projection in reel.html (concave cylinder, CSS perspective, wall scale).
Prints a JSON layout: {"orders": [[...] per column], "offsets": [...]} for columns -2..2.
"""
import json, math, random, sys

CW, GAP, R, PERSP, WSCALE, SPEED, DUR = 760, 30, 1700, 1300, 0.9, 45, 30
# aspect h/w of each source, in reel.html order
ASPECT = [1.0, 4704 / 5553, 1.0, 1786 / 1440, 1.0, 6272 / 7403, 372 / 720, 374 / 720]
H = [round(CW * a) for a in ASPECT]
COLS = [-2, -1, 0, 1, 2]
TIMES = [i * 0.25 for i in range(int(DUR / 0.25) + 1)]


def col_geom(c):
    th = c * (CW + GAP) / R
    z = R * (1 - math.cos(th))
    s = PERSP / (PERSP - z) * WSCALE
    x = 960 + R * math.sin(th) * s
    hw = CW / 2 * s * math.cos(th)
    vis_x = max(0, min(1920, x + hw) - max(0, x - hw)) / (2 * hw)
    return s, vis_x


GEOM = {c: col_geom(c) for c in COLS}


def visible(order, offset, c, t):
    """Yield (source, visible-area fraction) for a column at time t."""
    s, vx = GEOM[c]
    if vx <= 0:
        return
    period = sum(H[i] + GAP for i in order)
    scroll = SPEED * t + offset
    y = -(scroll % period) - 2 * period
    while y < 1400:
        for i in order:
            h = H[i]
            cy = y + h / 2
            top, bot = 540 + (cy - h / 2) * s, 540 + (cy + h / 2) * s
            vy = max(0, min(1080, bot) - max(0, top)) / (bot - top)
            if vy * vx > 0.12:
                yield i, vy * vx
            y += h + GAP


def score(layout):
    bad = 0.0
    for t in TIMES:
        seen = {}
        for c, (order, off) in zip(COLS, layout):
            for i, f in visible(order, off, c, t):
                seen.setdefault(i, []).append(f)
        for fs in seen.values():
            if len(fs) > 1:
                fs.sort(reverse=True)
                bad += sum(fs[1:])  # penalise every extra copy by how visible it is
    return bad


def rand_layout():
    out = []
    for _ in COLS:
        o = list(range(len(H)))
        random.shuffle(o)
        out.append((o, random.uniform(0, 6000)))
    return out


def mutate(layout):
    l = [(o[:], off) for o, off in layout]
    k = random.randrange(len(l))
    o, off = l[k]
    if random.random() < .5:
        a, b = random.sample(range(len(o)), 2)
        o[a], o[b] = o[b], o[a]
    else:
        off = (off + random.gauss(0, 400)) % 6000
    l[k] = (o, off)
    return l


random.seed(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
best = min((rand_layout() for _ in range(300)), key=score)
bs = score(best)
for it in range(6000):
    cand = mutate(best)
    cs = score(cand)
    if cs <= bs:
        best, bs = cand, cs
print(f"score={bs:.2f} heights={H}", file=sys.stderr)
for c, (o, off) in zip(COLS, best):
    print(f"  col {c:+d}: visible_x={GEOM[c][1]:.2f} order={o} offset={off:.0f}", file=sys.stderr)
print(json.dumps({"orders": [o for o, _ in best], "offsets": [round(off) for _, off in best]}))
