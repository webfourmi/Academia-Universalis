"""Audite l'assemblage nominal et l'export maillage dans FreeCAD."""
from argparse import ArgumentParser
from itertools import combinations
from math import hypot, isclose
from pathlib import Path
from tempfile import TemporaryDirectory
import FreeCAD
import Mesh
import MeshPart
import Part
from FreeCAD import Vector

root = Path(__file__).resolve().parents[1]
def macro(name):
    path = root / "docs" / name
    scope = {}
    exec(compile(path.read_text(encoding="utf-8"), str(path), "exec"), scope)
    return scope

supports = macro("au-01-supports.FCMacro")
tray, bridge, caster, coupon = supports["models"]
chassis = macro("au-01-chassis.FCMacro")
chassis["p"].set("B6", "60")
chassis["p"].set("B11", "14")
chassis["doc"].recompute()
chassis["build"]()
plate = chassis["doc"].Plate.Shape
wheels = [chassis["doc"].RoueGauche.Shape, chassis["doc"].RoueDroite.Shape]
installed = [tray.Shape, bridge.Shape, caster.Shape]

def overlap(first, second):
    a, b = first.BoundBox, second.BoundBox
    # Une face de contact sans épaisseur ne peut constituer une interférence.
    if any(min(getattr(a, axis + "Max"), getattr(b, axis + "Max")) -
           max(getattr(a, axis + "Min"), getattr(b, axis + "Min")) <= 1e-8 for axis in "XYZ"):
        return 0
    return first.common(second).Volume

for (i, first), (j, second) in combinations(enumerate([plate, *wheels, *installed]), 2):
    assert overlap(first, second) < 1e-6, (i, j, overlap(first, second), first.Volume, second.Volume)

def open_mount(piece, x, y, bottom, height):
    gauge = Part.makeCylinder(1.5, height, Vector(x, y, bottom))
    assert overlap(gauge,plate) < 1e-8, (x, y)
    assert overlap(gauge,piece.Shape) < 1e-8, (piece.Name, x, y)

for x in (-10, 30):
    for y in (-20, 20):
        open_mount(tray, x, y, 0, 8)
for x in (20, 80):
    open_mount(bridge, x, 40, 0, 8)
for y in (-10, 10):
    open_mount(caster, 95, y, -4, 8)
for x in (95 - 6.73, 95 + 6.73):
    bore = Part.makeCylinder(0.75, 7.5, Vector(x, 0, -28))
    assert bore.common(caster.Shape).Volume < 1e-8

# Le gabarit du pack et les cotes nominales de découpe doivent être libres.
pack = Part.makeBox(50, 29, 29, Vector(-15, -14.5, 8))
switch = Part.makeBox(37.2, 21.2, 2, Vector(31.4, 29.4, 36))
assert overlap(pack, tray.Shape) < 1e-8
assert overlap(switch, bridge.Shape) < 1e-8
assert isclose(caster.Shape.BoundBox.ZMin, -28, abs_tol=1e-8)

with TemporaryDirectory() as output:
    for piece in (tray, bridge, caster, coupon):
        shape = piece.Shape
        assert shape.isValid() and len(shape.Solids) == 1
        assert shape.BoundBox.XLength <= 230 and shape.BoundBox.YLength <= 200
        target = Path(output) / (piece.Name + ".stl")
        Mesh.export([piece], str(target))
        mesh = Mesh.Mesh(str(target))
        assert mesh.CountFacets > 0 and mesh.isSolid(), piece.Name

# Le fichier d'atelier reproduit le coupon nominal et repose à z = 0.
parser = ArgumentParser(description=__doc__)
parser.add_argument("--regenerer-coupon", action="store_true", help="réécrire le STL nominal")
options = parser.parse_args()
coupon_stl = root / "models/au01-coupon-supports.stl"
if options.regenerer_coupon:
    MeshPart.meshFromShape(Shape=coupon.Shape, LinearDeflection=0.015,
                           AngularDeflection=0.1, Relative=False).write(str(coupon_stl))
published = Mesh.Mesh(str(coupon_stl))
assert published.isSolid() and published.countComponents() == 1
bounds = published.BoundBox
for actual, target in [(bounds.XLength, 52), (bounds.YLength, 48),
                       (bounds.ZLength, 8), (bounds.ZMin, 0)]:
    assert isclose(actual, target, abs_tol=0.01)
assert isclose(published.Volume, coupon.Shape.Volume, rel_tol=0.001)

vertices = [point.Vector for point in published.Points]
for x in (-18.7, 18.7):
    for y in (-5.7, 15.7):
        for z in (0, 2):
            assert any((v - Vector(x, y, z)).Length < 0.01 for v in vertices), (x, y, z)
for x, radius in [(-10, 0.8), (0, 1.7), (10, 0.9)]:
    for z in (0, 8):
        ring = [v for v in vertices if abs(v.z - z) < 0.01
                and abs(hypot(v.x - x, v.y + 18) - radius) < 0.01]
        assert len(ring) >= 8, (x, z, radius)

dimensions = supports["dimensions"]
dimensions.set("B4", "47")
supports["doc"].recompute()
try:
    supports["build"]()
except ValueError as error:
    assert "Découpe" in str(error)
else:
    raise AssertionError("Découpe hors enveloppe acceptée.")
print("FreeCAD : assemblage, dix perçages d'appui et de montage, coupon et quatre STL vérifiés. STL d’atelier conforme aux cotes nominales.")
