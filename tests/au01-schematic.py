"""Contrôle du schéma logique AU-01 avec la netlist KiCad."""
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
schematic = root / 'docs/au-01-interfaces-diagnostic.kicad_sch'
sketch = (root / 'docs/au01/au01.ino').read_text(encoding='utf-8')
with TemporaryDirectory() as path:
    xml = Path(path) / 'interfaces.xml'
    subprocess.run([
        'kicad-cli', 'sch', 'export', 'netlist', '--format', 'kicadxml',
        '--output', str(xml), str(schematic),
    ], check=True, capture_output=True, text=True)
    parsed = ElementTree.parse(xml)

nets = {
    net.attrib['name'].removeprefix('/'): {
        (node.attrib['ref'], node.attrib['pin']) for node in net.findall('node')
    }
    for net in parsed.findall('./nets/net')
    if not net.attrib['name'].startswith('unconnected-')
}
assert nets == {
    '5V_USB': {('A1', '5'), ('J2', '1')},
    'DEPART': {('A1', '26'), ('SW2', '1')},
    'DRV_AIN1': {('A1', '20'), ('J1', '1')},
    'DRV_AIN2': {('A1', '21'), ('J1', '2')},
    'DRV_BIN1': {('A1', '24'), ('J1', '3')},
    'DRV_BIN2': {('A1', '25'), ('J1', '4')},
    'DRV_NFAULT': {('A1', '23'), ('J1', '5')},
    'GND': {('A1', '6'), ('A1', '7'), ('A1', '29'), ('J1', '6'), ('J2', '2'), ('SW1', '2'), ('SW2', '2')},
    'I2C_SCL': {('A1', '14'), ('A1', '32'), ('J2', '4')},
    'I2C_SDA': {('A1', '13'), ('A1', '31'), ('J2', '3')},
    'REARMEMENT': {('A1', '27'), ('SW1', '1')},
}
for signal, constant in [('DRV_NFAULT', 'driverFaultPin'), ('REARMEMENT', 'rearmPin'), ('DEPART', 'startPin')]:
    arduino_pin = next(pin for ref, pin in nets[signal] if ref == 'A1')
    arduino_node = parsed.find(f".//node[@ref='A1'][@pin='{arduino_pin}']")
    pin_number = re.match(r"D(\d+)", arduino_node.attrib['pinfunction']).group(1)
    assert re.search(rf'\b{constant}\s*=\s*{pin_number}\s*;', sketch)
print('KiCad : onze réseaux vérifiés, brochage du diagnostic cohérent.')
