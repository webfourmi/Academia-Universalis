#pragma once
#include <stdint.h>

enum class State { Idle, Running, Latched };
struct Input {
  uint32_t now, stamp;
  bool valid, driverOK, rearm, start;
  uint16_t distance;
};

class Controller {
  State state_ = State::Idle;
  bool previousRearm_ = true;
  bool previousStart_ = true;

public:
  State state() const { return state_; }

  bool update(Input input) {
    const bool rearmEdge = input.rearm && !previousRearm_;
    const bool startEdge = input.start && !previousStart_;
    previousRearm_ = input.rearm;
    previousStart_ = input.start;

    const bool safe = input.valid && input.driverOK
        && uint32_t(input.now - input.stamp) <= 100 && input.distance > 150;
    if (!safe) {
      state_ = State::Latched;
    } else if (state_ == State::Latched) {
      if (rearmEdge && !input.start) state_ = State::Idle;
    } else if (state_ == State::Idle && startEdge && !input.rearm) {
      state_ = State::Running;
    }
    return state_ == State::Running;
  }
};
