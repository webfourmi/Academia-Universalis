#pragma once
#include "RangeSampler.h"

// Registres et séquence de mesure simple de l'API ST et de Pololu VL53L0X 1.3.1.
// L'initialisation optique est effectuée par la bibliothèque, hors de ce pilote.
template<class Transport>
class Vl53l0xShot {
  static constexpr uint8_t startRegister = 0x00;
  static constexpr uint8_t clearRegister = 0x0B;
  static constexpr uint8_t interruptStatus = 0x13;
  static constexpr uint8_t resultRegister = 0x14;
  Transport& bus_;
  uint8_t stopVariable_ = 0;

  bool openPrivatePage() {
    return bus_.write(0x80, 1) && bus_.write(0xFF, 1) && bus_.write(0x00, 0);
  }

  bool closePrivatePage() {
    return bus_.write(0x00, 1) && bus_.write(0xFF, 0) && bus_.write(0x80, 0);
  }

  static uint16_t word(const uint8_t* bytes) {
    return (uint16_t(bytes[0]) << 8) | bytes[1];
  }

public:
  explicit Vl53l0xShot(Transport& bus) : bus_(bus) {}

  bool prepare() {
    return openPrivatePage() && bus_.read(0x91, &stopVariable_, 1) && closePrivatePage();
  }

  bool start() {
    // Un résultat d'une requête précédente ne doit jamais être repris.
    uint8_t flags;
    return bus_.write(clearRegister, 1)
        && bus_.read(interruptStatus, &flags, 1) && (flags & 0x1F) == 0
        && openPrivatePage() && bus_.write(0x91, stopVariable_) && closePrivatePage()
        && bus_.write(startRegister, 1);
  }

  ShotResult read(RawRange& raw) {
    uint8_t flags;
    if (!bus_.read(interruptStatus, &flags, 1) || (flags & 0x18))
      return ShotResult::BusError;
    if ((flags & 7) == 0) return ShotResult::Waiting;
    if ((flags & 7) != 4) return ShotResult::BusError;

    uint8_t data[12];
    if (!bus_.read(resultRegister, data, sizeof(data)) || !bus_.write(clearRegister, 1))
      return ShotResult::BusError;

    raw = {word(data + 10), word(data + 6), uint8_t((data[0] & 0x78) >> 3)};
    return ShotResult::Ready;
  }
};
