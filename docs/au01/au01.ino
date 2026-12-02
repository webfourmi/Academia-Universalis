// Diagnostic USB. Le pilote et le pack sont débranchés.
#include <Wire.h>
#include <VL53L0X.h>
#include "Controller.h"
#include "RangeSampler.h"
#include "Vl53l0xShot.h"

class RangingWire {
  static constexpr uint8_t address = 0x29;

public:
  bool write(uint8_t reg, uint8_t value) {
    Wire.beginTransmission(address);
    Wire.write(reg);
    Wire.write(value);
    return Wire.endTransmission() == 0 && !Wire.getWireTimeoutFlag();
  }

  bool read(uint8_t reg, uint8_t* data, uint8_t size) {
    Wire.beginTransmission(address);
    Wire.write(reg);
    if (Wire.endTransmission(false) != 0 || Wire.getWireTimeoutFlag()) return false;
    if (Wire.requestFrom(address, size) != size || Wire.getWireTimeoutFlag()) return false;
    for (uint8_t i = 0; i < size; ++i) data[i] = uint8_t(Wire.read());
    return true;
  }
};

Controller controller;
RangingWire transport;
Vl53l0xShot<RangingWire> sensor(transport);
RangeSampler ranging;
constexpr uint8_t driverFaultPin = 8;
constexpr uint8_t rearmPin = 12;
constexpr uint8_t startPin = 11;
constexpr uint8_t outputs[] = {5, 6, 9, 10};

const __FlashStringHelper* statusLabel(RangeStatus status) {
  switch (status) {
    case RangeStatus::Absent: return F("absent");
    case RangeStatus::Waiting: return F("attente");
    case RangeStatus::Valid: return F("valide");
    case RangeStatus::InvalidStatus: return F("statut-optique");
    case RangeStatus::WeakSignal: return F("signal-faible");
    case RangeStatus::OutsideWindow: return F("hors-plage");
    case RangeStatus::Timeout: return F("expiration");
    case RangeStatus::BusError: return F("erreur-I2C");
    case RangeStatus::Stale: return F("perimee");
  }
  return F("inconnu");
}

void setup() {
  for (auto pin : outputs) {
    digitalWrite(pin, LOW);
    pinMode(pin, OUTPUT);
  }
  pinMode(driverFaultPin, INPUT_PULLUP);
  pinMode(rearmPin, INPUT_PULLUP);
  pinMode(startPin, INPUT_PULLUP);
  Serial.begin(115200);
  Wire.begin();
  Wire.setWireTimeout(3000, true);
  VL53L0X initialization;
  initialization.setTimeout(60);
  uint8_t flags;
  const bool ready = initialization.init()
      && initialization.setMeasurementTimingBudget(33000)
      && !Wire.getWireTimeoutFlag()
      && transport.read(0x0A, &flags, 1) && (flags & 7) == 4
      && sensor.prepare();
  ranging.begin(ready);
}

void loop() {
  ranging.poll(sensor, millis);
  const uint32_t now = millis();
  const RangeSample sample = ranging.at(now);
  const Input input = {
    now, sample.stamp, sample.valid(), digitalRead(driverFaultPin) == HIGH,
    digitalRead(rearmPin) == LOW, digitalRead(startPin) == LOW, sample.millimetres
  };
  const bool request = controller.update(input);
  for (auto pin : outputs) digitalWrite(pin, LOW);
  static uint32_t last = 0;
  if (uint32_t(now - last) >= 250 && Serial.availableForWrite() >= 48) {
    last = now;
    Serial.print(F("AU01 "));
    Serial.print(statusLabel(sample.status));
    if (sample.valid()) {
      Serial.print(' ');
      Serial.print(sample.millimetres);
      Serial.print(F(" mm age="));
      Serial.print(now - sample.stamp);
      Serial.print(F(" ms"));
    } else if (sample.deviceStatus != 255) {
      Serial.print(F(" code="));
      Serial.print(sample.deviceStatus);
    }
    Serial.println(request ? F(" demande") : F(" STOP"));
  }
}
