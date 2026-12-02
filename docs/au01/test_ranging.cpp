// Exécuté sur ordinateur, sans capteur ni partie motrice.
#ifndef ARDUINO
#include "Controller.h"
#include "RangeSampler.h"
#include "Vl53l0xShot.h"
#include <array>
#include <cassert>
#include <utility>
#include <vector>

struct MockBus {
  uint8_t flags = 0;
  bool clearWorks = true;
  bool failRead = false;
  bool failWrite = false;
  std::array<uint8_t, 12> result{};
  std::vector<std::pair<uint8_t, uint8_t>> writes;

  bool read(uint8_t reg, uint8_t* data, uint8_t size) {
    if (failRead) return false;
    if (reg == 0x91 && size == 1) *data = 0xA8;
    else if (reg == 0x13 && size == 1) *data = flags;
    else if (reg == 0x14 && size == result.size()) {
      for (uint8_t i = 0; i < size; ++i) data[i] = result[i];
    } else assert(false);
    return true;
  }

  bool write(uint8_t reg, uint8_t value) {
    if (failWrite) return false;
    writes.emplace_back(reg, value);
    if (reg == 0x0B && value == 1 && clearWorks) flags = 0;
    return true;
  }
};

struct MockDevice {
  explicit MockDevice(uint32_t& now) : now(now) {}
  uint32_t& now;
  RawRange next{220, 32, 11};
  uint32_t readCost = 0;
  uint32_t startCost = 0;
  unsigned starts = 0;
  bool canStart = true;
  ShotResult result = ShotResult::Ready;

  bool start() {
    ++starts;
    now += startCost;
    return canStart;
  }

  ShotResult read(RawRange& raw) {
    now += readCost;
    raw = next;
    return result;
  }
};

void testProtocol() {
  MockBus bus;
  Vl53l0xShot<MockBus> sensor(bus);
  assert(sensor.prepare());
  bus.clearWorks = false;
  bus.flags = 4;
  assert(!sensor.start());  // Interrupt resté actif : pas de redémarrage sur une ancienne donnée.
  bus.clearWorks = true;
  bus.writes.clear();
  assert(sensor.start());
  const std::vector<std::pair<uint8_t, uint8_t>> expected{
    {0x0B, 1}, {0x80, 1}, {0xFF, 1}, {0x00, 0}, {0x91, 0xA8},
    {0x00, 1}, {0xFF, 0}, {0x80, 0}, {0x00, 1}
  };
  assert(bus.writes == expected);
  RawRange raw{};
  assert(sensor.read(raw) == ShotResult::Waiting);
  bus.flags = 0x0C;  // Donnée signalée avec erreur de mesure matérielle.
  assert(sensor.read(raw) == ShotResult::BusError);
  bus.flags = 4;
  bus.result = {{0x59, 0, 0, 0, 0, 0, 0x01, 0x43, 0, 0, 0x02, 0x70}};
  assert(sensor.read(raw) == ShotResult::Ready);
  assert(raw.status == 11 && raw.millimetres == 624 && raw.signalQ97 == 323);
  assert(sensor.read(raw) == ShotResult::Waiting);  // Acquittement effectif.
  bus.flags = 4;
  bus.failWrite = true;
  assert(sensor.read(raw) == ShotResult::BusError);
  bus.failWrite = false;
  bus.failRead = true;
  assert(sensor.read(raw) == ShotResult::BusError);
}

void testWindows() {
  uint32_t time = 0xfffffff0u;
  auto clock = [&] { return time; };
  MockDevice source(time);
  RangeSampler sampler;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::Absent && source.starts == 0);
  sampler.begin(true);
  sampler.poll(source, clock);
  time += 25;
  sampler.poll(source, clock);
  assert(sampler.at(time).valid() && sampler.at(time).millimetres == 220);
  assert(sampler.at(time).stamp == 0xfffffff0u);
  assert(sampler.at(84).valid());  // 100 ms au franchissement de uint32_t.
  assert(sampler.at(85).status == RangeStatus::Stale);
  sampler.poll(source, clock);
  assert(source.starts == 1);

  Controller controller;
  auto update = [&](bool start, bool rearm) {
    const auto sample = sampler.at(time);
    return controller.update({time, sample.stamp, sample.valid(), true, rearm, start, sample.millimetres});
  };
  assert(!update(false, false));
  assert(update(true, false));

  auto next = [&](RawRange raw, RangeStatus expectedStatus) {
    source.next = raw;
    time += 50;
    sampler.poll(source, clock);
    time += 25;
    sampler.poll(source, clock);
    assert(sampler.at(time).status == expectedStatus);
  };
  next({220, 31, 11}, RangeStatus::WeakSignal);
  assert(!update(false, false) && controller.state() == State::Latched);
  next({220, 32, 4}, RangeStatus::InvalidStatus);
  next({29, 32, 11}, RangeStatus::OutsideWindow);
  next({1201, 32, 11}, RangeStatus::OutsideWindow);
  next({30, 32, 11}, RangeStatus::Valid);
  next({1200, 32, 11}, RangeStatus::Valid);
  assert(!update(false, true) && controller.state() == State::Idle);
  assert(update(true, false));

  time += 50;
  sampler.poll(source, clock);
  source.result = ShotResult::BusError;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::BusError);
  assert(!update(false, false));
  unsigned count = source.starts;
  time += 1000;
  sampler.poll(source, clock);
  assert(source.starts == count); // Redémarrage de la carte requis après défaut I²C.
}

void testDeadlines() {
  uint32_t time = 0;
  auto clock = [&] { return time; };
  MockDevice source(time);
  RangeSampler sampler;
  sampler.begin(true);
  sampler.poll(source, clock);
  time = 65;
  source.readCost = 5;
  sampler.poll(source, clock);
  assert(sampler.at(time).valid()); // Lecture achevée à 70 ms.

  time += 50;
  sampler.poll(source, clock);
  time += 66;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::Timeout); // 71 ms après requête.

  sampler.begin(true);
  time = 1000;
  source.result = ShotResult::Waiting;
  source.readCost = 0;
  sampler.poll(source, clock);
  time = 1070;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::Waiting);
  time = 1071;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::Timeout);

  sampler.begin(true);
  source.startCost = 71;
  sampler.poll(source, clock);
  assert(sampler.at(time).status == RangeStatus::Timeout);
}

int main() {
  testProtocol();
  testWindows();
  testDeadlines();
}
#endif
