#pragma once
#include <stdint.h>

enum class ShotResult : uint8_t { Waiting, Ready, BusError };
enum class RangeStatus : uint8_t {
  Absent, Waiting, Valid, InvalidStatus, WeakSignal, OutsideWindow, Timeout, BusError, Stale
};

struct RawRange {
  uint16_t millimetres;
  uint16_t signalQ97;
  uint8_t status;
};

struct RangeSample {
  uint32_t stamp;
  uint16_t millimetres;
  RangeStatus status;
  uint8_t deviceStatus;

  bool valid() const { return status == RangeStatus::Valid; }
};

class RangeSampler {
  static constexpr uint32_t cadenceMs = 50;
  static constexpr uint32_t deadlineMs = 70;
  static constexpr uint32_t maxAgeMs = 100;
  RangeSample sample_{0, 0, RangeStatus::Absent, 255};
  uint32_t startedAt_ = 0;
  bool active_ = false;
  bool pending_ = false;
  bool started_ = false;

  void stop(uint32_t time, RangeStatus why) {
    sample_ = {time, 0, why, 255};
    active_ = false;
    pending_ = false;
  }

public:
  void begin(bool available) {
    sample_ = {0, 0, available ? RangeStatus::Waiting : RangeStatus::Absent, 255};
    active_ = available;
    pending_ = started_ = false;
  }

  template<class Device, class Clock>
  void poll(Device& device, Clock now) {
    if (!active_) return;

    const uint32_t time = now();
    if (!pending_) {
      if (started_ && uint32_t(time - startedAt_) < cadenceMs) return;

      startedAt_ = time;  // Marque le début de la requête, avant tout appel I²C.
      started_ = true;
      if (!device.start()) {
        stop(now(), RangeStatus::BusError);
      } else if (uint32_t(now() - startedAt_) > deadlineMs) {
        stop(now(), RangeStatus::Timeout);
      } else {
        pending_ = true;
      }
      return;
    }

    if (uint32_t(time - startedAt_) > deadlineMs) {
      stop(time, RangeStatus::Timeout);
      return;
    }

    RawRange raw{};
    const ShotResult result = device.read(raw);
    const uint32_t finishedAt = now();
    if (result == ShotResult::BusError) {
      stop(finishedAt, RangeStatus::BusError);
      return;
    }
    if (uint32_t(finishedAt - startedAt_) > deadlineMs) {
      stop(finishedAt, RangeStatus::Timeout);
      return;
    }
    if (result == ShotResult::Waiting) return;

    pending_ = false;
    RangeStatus status = RangeStatus::Valid;
    if (raw.status != 11) status = RangeStatus::InvalidStatus;
    else if (raw.signalQ97 < 32) status = RangeStatus::WeakSignal;  // 0,25 Mcps.
    else if (raw.millimetres < 30 || raw.millimetres > 1200) status = RangeStatus::OutsideWindow;
    sample_ = {startedAt_, raw.millimetres, status, raw.status};
  }

  RangeSample at(uint32_t time) const {
    RangeSample copy = sample_;
    if (copy.valid() && uint32_t(time - copy.stamp) > maxAgeMs) copy.status = RangeStatus::Stale;
    return copy;
  }
};
