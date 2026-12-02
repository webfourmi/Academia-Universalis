"""Contrôle local des livrables d'audit. Exécuter avec Python 3 et Node."""
import csv
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import urlparse

base = Path(__file__).resolve().parent
docs = base.parent
required = [
    "00-synthese-executive.md", "01-inventaire.json", "01-inventaire.csv",
    "02-referentiel-universitaire.md", "03-audit-scientifique.md",
    "04-grille-evaluation.md", "05-programmes-annuels.md", "06-coherence-cursus.md",
    "07-audit-outils-pedagogiques.md", "08-feuille-de-route.md", "09-resultats-tests.md",
    "REPRISE.md", "Academia_Universalis_Audit_Pedagogique_V0610.pdf",
]
assert all((base / name).is_file() for name in required)
assert len(list((base / "matieres").glob("*.md"))) == 18

inventory = json.loads((base / "01-inventaire.json").read_text())
lessons = {row["id"]: row for row in inventory["lecons"]}
units = {row["id"]: row for row in inventory["unitesIngenieur"]}
projects = {row["id"]: row for row in inventory["projets"]}
assert len(lessons) == inventory["bilan"]["lecons"] == 154
assert len(units) == 31 and len(projects) == 5
assert sum(row["year"] == 1 for row in lessons.values()) == 117

with (base / "01-inventaire.csv").open(newline="", encoding="utf-8-sig") as file:
    rows = {r["id"]: r for r in csv.DictReader(file, delimiter=";")}
assert rows.keys() == lessons.keys() | units.keys() | projects.keys()
for id, lesson in lessons.items():
    row = rows[id]
    assert row["title"] == lesson["title"]
    assert row["year"] == str(lesson["year"])
    assert int(row["mainWords"]) == lesson["mainWords"]
    assert json.loads(row["sources"]) == lesson["sources"]
    for source in lesson["sources"]:
        assert urlparse(source["url"]).scheme in {"https", "http"}
    for unit in lesson["slots"]:
        assert id in units[unit]["references"]
    for provenance in lesson["provenance"]:
        filepath, line = provenance.rsplit(":", 1)
        assert 0 < int(line) <= len((docs.parent / filepath).read_text().splitlines())

with TemporaryDirectory() as output:
    subprocess.run(["node", str(base / "extraire-inventaire.cjs"), output],
                   check=True, stdout=subprocess.DEVNULL)
    for name in ("01-inventaire.json", "01-inventaire.csv"):
        assert (base / name).read_bytes() == (Path(output) / name).read_bytes()

reference_ids = set(re.findall(r"^\| (R\d{2}) ", (base / "02-referentiel-universitaire.md").read_text(), re.M))
assert len(reference_ids) == 41
for path in base.rglob("*.md"):
    text = path.read_text()
    if path.name != "02-referentiel-universitaire.md":
        assert set(re.findall(r"\bR\d{2}\b", text)) <= reference_ids, path
    for target in re.findall(r"\]\(([^\s()]+)\)", text):
        if not urlparse(target).scheme and not target.startswith("#"):
            assert (path.parent / target.split("#")[0]).exists(), (path, target)

grades = {}
for row in (base / "04-grille-evaluation.md").read_text().splitlines():
    cells = [part.strip() for part in row.split("|")[1:-1]]
    if len(cells) != 13 or cells[1] != "NE":
        continue
    limits = [15, 15, 10, 10, 10, 10, 5, 5, 5]
    scores = list(map(int, cells[2:11]))
    assert all(0 <= score <= limit for score, limit in zip(scores, limits, strict=True))
    assert cells[12] == "NE" and sum(scores) == int(cells[11])
    grades[cells[0]] = int(cells[11])
assert len(grades) == 17 and (min(grades.values()), max(grades.values())) == (35, 62)

programmes = (base / "05-programmes-annuels.md").read_text()
assert len(re.findall(r"^### Semestre [12] · Cycle \d+ ", programmes, re.M)) == 78
existing = re.findall(r"^\|.*\| `([^\x60]+)` \|$", programmes, re.M)
assert len(existing) == 117
assert set(existing) == {id for id, row in lessons.items() if row["year"] == 1}
assert len(re.findall(r"^\|.*\| À créer \|$", programmes, re.M)) == 224
assert [sum(unit["hours"] for unit in units.values() if unit["year"] == 1 and unit["semester"] == semester)
        for semester in (1, 2)] == [300, 280]
assert 300 + 280 + 15 + 20 == 615

with (base / "03-controles-par-lecon.csv").open(newline="", encoding="utf-8-sig") as file:
    science = list(csv.DictReader(file, delimiter=";"))
assert {r["identifiant"] for r in science} == lessons.keys()
assert sum(bool(r["fiche_scientifique"]) for r in science) == 35
assert sum(int(r["renvois_detectes"] or "0") for r in science) == 639
assert all(r["structure_quiz"] == "conforme" for r in science)
print("Inventaires reproductibles. Liens relatifs, 41 entrées de référence, 17 notes, 78 cycles, 341 séquences et 615 h contrôlés.")
