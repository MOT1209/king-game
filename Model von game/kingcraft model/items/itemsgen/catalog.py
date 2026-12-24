"""Item catalog for the Blender "all items" scene.

Reads the seven wiki item lists from ``../item/item-guide.md`` (the local copy of
https://minecraft.wiki/w/Item), adds the single unimplemented item (Ruby), removes
the 42 tools (6 tool types x 7 materials, owned by the ``tools/`` folder) and gives
every remaining item exactly one primary category.
"""
import io
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ITEMS_DIR = os.path.dirname(HERE)
MODEL_DIR = os.path.dirname(ITEMS_DIR)
GUIDE_PATH = os.path.join(MODEL_DIR, "item", "item-guide.md")

# Categories, in precedence order (first list that mentions an item wins).
CATEGORY_ORDER = [
    ("world", "عناصر لها استخدام في العالم"),
    ("indirect", "عناصر ذات استخدام غير مباشر"),
    ("spawn_egg", "بيض التوليد"),
    ("education", "عناصر Minecraft Education"),
    ("removed", "عناصر محذوفة"),
    ("unimplemented", "عناصر غير منفّذة"),
    ("joke", "عناصر المزاح"),
    ("block", "عناصر تُنشئ بلوكات أو سوائل أو كيانات"),
]
# The <details> blocks appear in the guide in this order.
DETAILS_ORDER = ["block", "world", "indirect", "spawn_egg", "education", "removed", "joke"]

CATEGORY_TITLES = {
    "block": "Blocks & placeable items",
    "world": "World-use items",
    "indirect": "Indirect-use items",
    "spawn_egg": "Spawn eggs",
    "education": "Education items",
    "removed": "Removed items",
    "unimplemented": "Unimplemented item",
    "joke": "April Fools items",
}

TOOL_TIERS = ["Wooden", "Stone", "Copper", "Iron", "Golden", "Diamond", "Netherite"]
TOOL_KINDS = ["Axe", "Pickaxe", "Shovel", "Hoe", "Spear", "Sword"]
TOOLS = {t + " " + k for t in TOOL_TIERS for k in TOOL_KINDS}


def parse_details_lists(path=GUIDE_PATH):
    """Return {category: [names]} parsed from the <details> lists of the guide."""
    text = io.open(path, encoding="utf-8").read()
    blocks = re.findall(r"<details>\s*<summary>.*?</summary>\s*(.*?)\s*</details>", text, re.S)
    if len(blocks) != len(DETAILS_ORDER):
        raise ValueError("expected %d item lists, found %d" % (len(DETAILS_ORDER), len(blocks)))
    out = {}
    for cat, body in zip(DETAILS_ORDER, blocks):
        out[cat] = [n.strip() for n in body.split(",") if n.strip()]
    # The single unimplemented item is not inside a <details> block.
    out["unimplemented"] = ["Ruby"] if "`Ruby`" in text else []
    return out


def build_catalog(include_tools=False):
    """Return an ordered list of dicts: {"name", "category"}."""
    raw = parse_details_lists()
    seen = {}
    for cat, _title in CATEGORY_ORDER:
        for name in raw.get(cat, []):
            if name in seen:
                continue
            if not include_tools and name in TOOLS:
                seen[name] = "__tools__"
                continue
            seen[name] = cat
    items = [{"name": n, "category": c} for n, c in seen.items() if c != "__tools__"]
    return items


if __name__ == "__main__":
    items = build_catalog()
    raw = parse_details_lists()
    print("raw counts:", {k: len(v) for k, v in raw.items()})
    from collections import Counter
    c = Counter(i["category"] for i in items)
    print("catalog counts:", dict(c), "total:", len(items))
    missing_tools = [t for t in sorted(TOOLS) if t not in set(sum(raw.values(), []))]
    print("tools missing from guide lists:", missing_tools)
