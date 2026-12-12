# Inject rendered model thumbnails into farm-report.html gallery placeholder.
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMGDIR = os.path.join(ROOT, "report-img")
REPORT = os.path.join(ROOT, "farm-report.html")

LABELS = {
    "farmer": "🧑‍🌾 المزارع v2 (بأنيميشن)",
    "watering_can": "🚿 علبة سقاية",
    "basket": "🧺 سلة حصاد",
    "chicken": "🐔 دجاجة",
    "cow": "🐄 بقرة",
    "pig": "🐖 خنزير",
    "sheep": "🐑 خروف",
    "bee": "🐝 نحلة",
    "barn": "🛖 حظيرة",
    "silo": "🏚️ صومعة",
    "well": "🪣 بئر",
    "windmill": "🌬️ طاحونة هواء",
    "market_stall": "🏪 كشك سوق",
    "sprinkler": "💦 رشاش ماء",
    "fence": "🚧 سياج",
    "tree": "🌲 شجرة",
    "bush": "🌿 شجيرة",
    "rock": "🪨 صخرة",
    "cloud": "☁️ غيوم",
    "sunflower": "🌻 دوّار الشمس",
    "scarecrow": "🎃 فزاعة",
    "wood_pile": "🪵 كومة حطب",
    "hay_bale": "🌾 بالة قش",
    "golden_shovel": "✨ مجرفة ذهبية",
}
CROP_LABELS = {
    "radish": "🥬 فجل", "carrot": "🥕 جزر", "wheat": "🌾 قمح",
    "tomato": "🍅 طماطم", "pumpkin": "🎃 يقطين", "corn": "🌽 ذرة",
}
STAGES = {0: "مرحلة ٠", 1: "مرحلة ١", 2: "مرحلة ٢ (ناضج)"}

PREFERRED = ["farmer", "watering_can", "basket", "chicken", "cow", "pig", "sheep", "bee",
             "barn", "silo", "well", "windmill", "market_stall", "sprinkler", "fence",
             "tree", "bush", "rock", "cloud", "sunflower", "scarecrow", "wood_pile",
             "hay_bale", "golden_shovel"]


def label_for(name):
    if name in LABELS:
        return LABELS[name]
    base, _, stage = name.rpartition("_")
    if base in CROP_LABELS and stage.isdigit():
        return f"{CROP_LABELS[base]} — {STAGES[int(stage)]}"
    return name


def main():
    names = [os.path.splitext(f)[0] for f in os.listdir(IMGDIR) if f.endswith(".png")]
    ordered = [n for n in PREFERRED if n in names] + sorted(n for n in names if n not in PREFERRED)
    figs = []
    for n in ordered:
        lab = label_for(n)
        figs.append(
            f'  <figure><img src="report-img/{n}.png" alt="{lab}" loading="lazy">'
            f"<figcaption>{lab}</figcaption></figure>"
        )
    gallery = '<div class="gallery">\n' + "\n".join(figs) + "\n</div>"
    html = open(REPORT, encoding="utf-8").read()
    if "<!-- MODEL-GALLERY -->" not in html:
        print("PLACEHOLDER MISSING — gallery not injected")
        return
    html = html.replace("<!-- MODEL-GALLERY -->", gallery)
    gallery_count = html.count('class="gallery"') + len(figs)
    open(REPORT, "w", encoding="utf-8").write(html)
    print(f"INJECTED {len(figs)} FIGURES into farm-report.html")


if __name__ == "__main__":
    main()
