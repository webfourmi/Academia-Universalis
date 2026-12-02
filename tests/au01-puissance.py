"""Contrôle du chemin d'énergie AU-01, indépendant du firmware."""
from math import isclose, log
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
diagram = root / 'docs/au-01-puissance.kicad_sch'

with TemporaryDirectory() as directory:
    netlist = Path(directory) / 'puissance.xml'
    subprocess.run([
        'kicad-cli', 'sch', 'export', 'netlist', '--format', 'kicadxml',
        '--output', str(netlist), str(diagram),
    ], check=True, capture_output=True, text=True)
    parsed = ElementTree.parse(netlist)

nets = {
    net.attrib['name'].removeprefix('/'): {
        (node.attrib['ref'], node.attrib['pin']) for node in net.findall('node')
    }
    for net in parsed.findall('./nets/net')
}

# Les deux consommateurs doivent se trouver après F1 et S1, sans fil de pontage.
# Vérifier aussi l'anode de D1, la polarité de C1 et les retours des deux ponts.
assert nets == {
    'BAT_PLUS': {('J1', '1'), ('F1', '1')},
    'BAT_PROTEGE': {('F1', '2'), ('S1', '1')},
    'VM_COUPE': {('S1', '2'), ('C1', '1'), ('R1', '1'), ('D1', '2'), ('J4', '1')},
    'VIN_LOGIQUE': {('D1', '1'), ('J2', '1')},
    'USB_VBUS_5V': {('J2', '3'), ('J3', '1')},
    'GND': {('J1', '2'), ('C1', '2'), ('R1', '2'), ('J2', '2'), ('J3', '2'), ('J4', '2')},
    'AOUT1': {('J4', '3'), ('M1', '1')},
    'AOUT2': {('J4', '4'), ('M1', '2')},
    'BOUT1': {('J4', '5'), ('M2', '1')},
    'BOUT2': {('J4', '6'), ('M2', '2')},
}

values = {part.attrib['ref']:part.findtext('value') for part in parsed.findall('./components/comp')}
assert values['F1'] == 'ATOF 2 A / 32 V CC'
assert values['C1'] == '100 uF / 25 V'
assert values['R1'] == '2,2 kΩ / 0,25 W'
assert values['D1'] == 'SB340'

worst_logic_current = 5 * 0.25 / ((4 - 0.5) * 0.75)
combined_current = 2 * 0.67 + worst_logic_current + 6 / (2200 * 0.95)
passive_discharge_seconds = 2200 * 1.05 * 100e-6 * 1.20 * log(6 / 0.5)
assert isclose(combined_current, 1.82, abs_tol=0.005)
assert isclose(passive_discharge_seconds, 0.69, abs_tol=0.005)
print('KiCad : les dix réseaux de puissance et les estimations de courant et de décharge sont cohérents.')
