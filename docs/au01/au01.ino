// Prototype de diagnostic. Aucun actionnement moteur dans ce sketch.
#include "Controller.h"
Controller controller;
const uint8_t outputs[] = {5, 6, 9, 10};

void setup() {
  for (auto pin : outputs) {
    digitalWrite(pin, LOW);
    pinMode(pin, OUTPUT);
  }
  pinMode(8, INPUT_PULLUP);
  pinMode(12, INPUT_PULLUP);
  pinMode(4, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  // L'adaptateur de capteur est absent. Une lecture invalide interdit tout départ.
  const uint32_t now = millis();
  const Input input = {
    now, now, false, digitalRead(8) == HIGH,
    digitalRead(12) == LOW, digitalRead(4) == LOW, 0
  };
  const bool request = controller.update(input);
  for (auto pin : outputs) digitalWrite(pin, LOW);
  static uint32_t last = 0;
  if (uint32_t(now - last) >= 250) {
    last = now;
    Serial.println(request ? "REQUEST (diagnostic only)" : "STOP");
  }
}
