#pragma once
#include <stdint.h>
enum class State { Idle, Running, Latched };
struct Input { uint32_t now, stamp; bool valid, driverOK, arm; uint16_t distance; };
class Controller {
  State state_ = State::Idle;
  bool previousArm = true;
public:
  State state() const { return state_; }
  bool update(Input in) {
    const bool edge = in.arm && !previousArm;
    previousArm = in.arm;
    const bool safe = in.valid && in.driverOK && uint32_t(in.now-in.stamp)<=100 && in.distance>150;
    if (!safe) state_=State::Latched;
    else if (edge && state_!=State::Running) state_=State::Running;
    return state_==State::Running;
  }
};
