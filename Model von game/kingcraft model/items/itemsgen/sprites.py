"""Sprite dispatcher for all item models (1703)."""
from . import families
from . import glyphs_world as world
from . import glyphs_indirect as indirect
from . import glyphs_misc as misc
from . import glyphs_blocks as blocks
from . import blockdefs as BD
from . import models

# Merge explicit glyph registries (later modules don't override earlier ones).
_REG = {}
for _mod in (world, indirect, misc, blocks):
    for _name, _fn in _mod.ITEMS.items():
        _REG.setdefault(_name, _fn)


def sprite_for(name):
    """Return a (16,16,4) float32 RGBA sprite for the given catalog item name."""
    fn = models.ITEMS.get(name)
    if fn is not None:
        return fn()

    # Families next (overrides cube placeholders like Copper Golem Statue / Lightning Rod)
    fn = families.ITEMS.get(name)
    if fn is not None:
        return fn()

    fn = _REG.get(name)
    if fn is not None:
        return fn()

    spr = BD.cube_sprite(name)
    if spr is not None:
        return spr

    spr = BD.derived_sprite(name)
    if spr is not None:
        return spr

    raise KeyError(f"No sprite generator for item: {name!r}")


def all_item_names():
    from .catalog import build_catalog
    return [c["name"] for c in build_catalog()]
