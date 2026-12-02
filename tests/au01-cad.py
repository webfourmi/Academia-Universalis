"""Contrôle du plateau avec le module Python FreeCAD. Nécessite FreeCAD et Part."""
from math import isclose
from pathlib import Path
import FreeCAD

macro = Path(__file__).resolve().parents[1] / "docs/au-01-chassis.FCMacro"
scope = {}
exec(compile(macro.read_text(), str(macro), "exec"), scope)
doc, dimensions, rebuild = (scope[name] for name in ("doc", "p", "build"))
plate = doc.Plate.Shape
assert plate.isValid() and len(plate.Solids) == 1
assert isclose(plate.BoundBox.XLength, 190, abs_tol=1e-8)
assert isclose(plate.BoundBox.YLength, 140, abs_tol=1e-8)
for wheel in (doc.RoueGauche.Shape, doc.RoueDroite.Shape):
    assert not plate.common(wheel).Solids
    assert isclose(plate.distToShape(wheel)[0], 5, abs_tol=1e-8)
dimensions.set("B2", "150")
doc.recompute()
try:
    rebuild()
except ValueError as error:
    assert "dégagement" in str(error)
else:
    raise AssertionError("Variante sans marge latérale acceptée")
dimensions.set("B2", "138")
doc.recompute()
rebuild()
assert isclose(doc.Plate.Shape.distToShape(doc.RoueGauche.Shape)[0], 6, abs_tol=1e-8)
print("FreeCAD", ".".join(FreeCAD.Version()[:3]), "plateau valide, garde nominale 5 mm, variante à zéro rejetée")
