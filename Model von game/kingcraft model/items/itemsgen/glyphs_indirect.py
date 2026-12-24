"""Indirect-category item registry: sherds, trims, banner patterns and materials."""
from .core import P, two, hexc, METALS
from . import glyphs_mats as M
from . import glyphs_gear as GG
from . import glyphs_plants as GP
from . import glyphs_sherds as S
from . import glyphs_props as PR

ITEMS = {}


def register(name, fn):
    ITEMS[name] = fn


# ===========================================================================
# Pottery sherds
# ===========================================================================
for _sym in S.SHERD_SYMBOLS:
    register(_sym + " Pottery Sherd", (lambda k=_sym: S.sherd(k)))

# ===========================================================================
# Armour trims
# ===========================================================================
for _pat in S.TRIM_MASKS:
    register(_pat if _pat == "Netherite Upgrade" else _pat + " Armor Trim",
             (lambda k=_pat: S.trim(k)))

# ===========================================================================
# Banner patterns
# ===========================================================================
for _bp in S.BANNER_MASKS:
    register(_bp + " Banner Pattern", (lambda k=_bp: S.banner_pattern(k)))

# ===========================================================================
# Materials
# ===========================================================================
register("Blaze Powder", lambda: M.dust(P("#E8A020")))
register("Blaze Rod", lambda: M.rod(P("#F0B020"), "blaze"))
register("Breeze Rod", lambda: M.rod(P("#8A9AD8"), "breeze"))
register("Clay Ball", lambda: M.clump(METALS["clay"]))
register("Copper Ingot", lambda: M.ingot(METALS["copper"]))
register("Copper Nugget", lambda: M.nugget(METALS["copper"]))
register("Diamond", lambda: M.gem(METALS["diamond"], "diamond"))
register("Disc Fragment", lambda: M.disc_fragment(P("#2A2A32")))
register("Echo Shard", lambda: M.echo_shard(P("#1E5C5A")))
register("Emerald", lambda: M.gem(METALS["emerald"], "emerald"))
register("Feather", lambda: PR.feather(P("#F0F0F2")))
register("Fermented Spider Eye", lambda: M.spider_eye(P("#7A4A8A"), True))
register("Firework Star", lambda: PR.firework_star(P("#C8403A"), "#FFE070"))
register("Flint", lambda: M.flint(P("#4A4A52")))
register("Ghast Tear", lambda: M.tear(P("#E8F8F8")))
register("Glowstone Dust", lambda: M.dust(P("#E8C858")))
register("Gold Nugget", lambda: M.nugget(METALS["gold"]))
register("Gunpowder", lambda: M.dust(P("#7A7A82")))
register("Heart of the Sea", lambda: M.heart(P("#2A78C8")))
register("Iron Nugget", lambda: M.nugget(METALS["iron"]))
register("Leather", lambda: M.leather(P("#9A5A32")))
register("Magma Cream", lambda: M.orb(P("#D86A20"), "magma"))
register("Nautilus Shell", lambda: M.shell(P("#D8E2E8")))
register("Nether Quartz", lambda: M.gem(METALS["quartz"], "quartz"))
register("Nether Star", lambda: M.star(P("#F0E8C8")))
register("Netherite Ingot", lambda: M.ingot(METALS["netherite"]))
register("Netherite Scrap", lambda: M.scrap(METALS["netherite"]))
register("Paper", lambda: M.paper(P("#EDE4CC")))
register("Phantom Membrane", lambda: M.membrane(P("#5AA8A0")))
register("Prismarine Crystals", lambda: M.crystal(P("#6AD8C0")))
register("Prismarine Shard", lambda: M.shard(P("#3EA890")))
register("Rabbit Hide", lambda: M.rabbit_hide(P("#B08458")))
register("Rabbit's Foot", lambda: M.rabbit_foot(P("#E8D098")))
register("Raw Copper", lambda: M.raw_ore(METALS["copper"]))
register("Raw Gold", lambda: M.raw_ore(METALS["gold"]))
register("Raw Iron", lambda: M.raw_ore(METALS["iron"]))
register("Resin Clump", lambda: M.clump(METALS["resin"]))
register("Shulker Shell", lambda: M.shell(P("#8A5AA8"), "shulker"))
register("Stick", lambda: M.rod(P("#8A5A32"), "stick"))
register("Turtle Scute", lambda: M.scute(P("#5AA83A")))

# ===========================================================================
# Specials
# ===========================================================================
register("Clock", lambda: GG.clock(METALS["gold"]))
register("Lodestone Compass",
         lambda: GG.compass(METALS["iron"], needle=("#D83030", "#303038"), dial=P("#5A5A7A")))
register("Recovery Compass",
         lambda: GG.compass(P("#4A8A8A"), needle=("#58C8C0", "#303038")))
register("Dragon's Breath", lambda: GG.potion(P("#C83AC8"), "dragon"))
register("Glistering Melon Slice", lambda: GP.melon_slice("glistering"))
register("Popped Chorus Fruit", lambda: GP.chorus("popped"))
