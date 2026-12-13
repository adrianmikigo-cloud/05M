import json
SPANS = {"A": (0, 5.2), "B": (5.2, 10.4), "C": (10.4, 15.5), "D": (15.5, 21.0), "E": (21.0, 29.98)}
def ks(span, pts):
    # pts: list of (t, dict); keeps t strictly inside the shot span
    out = []
    for t, d in pts:
        t = min(t, span - 0.05)
        out.append({"t": round(t, 3), **d})
    return out
def shot(name, bg, layers):
    s, e = SPANS[name]
    span = e - s
    L = [{"type": "image", "id": f"{name}-bg", "path": f"art/{bg}", "x": 0, "y": 0, "w": 1280}]
    for l in layers:
        span_keys = l.pop("_keys")
        l["keys"] = ks(span, span_keys)
        l["motion"] = {"role": l.pop("_role"), "reason": l.pop("_reason")}
        L.append(l)
    return {"start": round(s, 3), "end": round(e, 3), "layers": L}
def img(id_, path, w, x, y, keys, role, reason):
    return {"type": "image", "id": id_, "path": f"art/{path}", "w": w, "x": x, "y": y,
            "_keys": keys, "_role": role, "_reason": reason}
shots = [
    shot("A", "bg_lake.png", [
        img("A-sun", "sun.png", 220, 530, 330, [(0, {"x": 530, "y": 330}), (5.1, {"x": 530, "y": 160})], "prop", "The sun rises over the still lake"),
        img("A-boat", "boat.png", 200, 180, 420, [(0, {"x": 180, "y": 420}), (5.1, {"x": 560, "y": 430})], "prop", "A small boat drifts toward the middle"),
    ]),
    shot("B", "bg_river.png", [
        img("B-bird", "bird.png", 120, -140, 140, [(0, {"x": -140, "y": 150}), (2.5, {"x": 600, "y": 110}), (5.1, {"x": 1300, "y": 150})], "prop", "A bird follows the river through the valley"),
    ]),
    shot("C", "bg_mountains.png", [
        img("C-cloud1", "cloud.png", 360, -380, 60, [(0, {"x": -380, "y": 60}), (5.0, {"x": 1300, "y": 60})], "prop", "Clouds drift over the peaks"),
        img("C-cloud2", "cloud.png", 300, 1300, 170, [(0, {"x": 1300, "y": 170}), (5.0, {"x": -320, "y": 170})], "prop", "A second cloud crosses the other way"),
    ]),
    shot("D", "bg_forest.png", [
        img("D-ripple", "ripple.png", 300, 200, 480, [(0, {"x": 200, "y": 480}), (2.7, {"x": 420, "y": 500}), (5.4, {"x": 260, "y": 480})], "prop", "The lake surface ripples under the trees' reflection"),
        img("D-bird", "bird.png", 120, 1200, 110, [(0, {"x": 1200, "y": 110}), (5.4, {"x": -150, "y": 130})], "prop", "A bird glides past the forest"),
    ]),
    shot("E", "bg_sunset.png", [
        img("E-sun", "sun.png", 260, 880, 120, [(0, {"x": 880, "y": 120}), (8.8, {"x": 880, "y": 430})], "prop", "The sun sinks low and the sky turns gold"),
        img("E-ripple", "ripple.png", 320, 300, 560, [(0, {"x": 300, "y": 560}), (4.4, {"x": 360, "y": 580}), (8.8, {"x": 300, "y": 560})], "prop", "Calm water reflects the last light"),
    ]),
]
captions = [
    {"start": 1.0, "end": 3.14, "text": "Morning light touches the still lake."},
    {"start": 3.84, "end": 5.96, "text": "A small boat drifts toward the middle."},
    {"start": 6.96, "end": 9.95, "text": "The river begins its slow journey through the valley."},
    {"start": 10.73, "end": 13.81, "text": "Above, the mountains hold their quiet clouds."},
    {"start": 14.49, "end": 16.89, "text": "Trees lean in to see their reflection."},
    {"start": 17.83, "end": 19.37, "text": "As the sun sinks low, the sky turns gold,"},
    {"start": 19.87, "end": 21.34, "text": "and everything slows down,"},
    {"start": 21.83, "end": 23.36, "text": "just for a moment."},
]
p = {
    "version": 1, "style": "B2", "width": 1280, "height": 720, "fps": 30,
    "voice": {"path": "narration.wav", "lead": 1.0, "tail": 4.6},
    "captions": captions,
    "shots": shots,
    "ambience": [{"path": "ambience.wav", "start": 0, "end": 29.98, "gain": 0.03}],
    "music": {"path": "piano.wav", "gain": 0.12},
    "sfx": [],
    "reference_review": {"author_id": "", "capability": {"mode": "sample_target", "environment": "", "limitations": []}},
}
json.dump(p, open("project.json", "w"), indent=2, ensure_ascii=False)
print("written")
