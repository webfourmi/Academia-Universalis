// Ce fichier n'est actif que lors des tests sur ordinateur.
#ifndef ARDUINO
#include "Controller.h"
#include <cassert>

bool update(Controller& controller, uint32_t t, bool rearm, bool start,
            bool valid = true, uint16_t distance = 200, bool driver = true) {
  return controller.update({t, t, valid, driver, rearm, start, distance});
}

int main() {
  Controller controller;
  assert(!update(controller, 0, true, true));   // Commandes maintenues au démarrage
  assert(!update(controller, 1, false, false));
  assert(update(controller, 2, false, true));
  assert(!update(controller, 3, false, true, true, 150));
  assert(controller.state() == State::Latched);
  assert(!update(controller, 4, true, true));
  assert(!update(controller, 5, true, false));  // Aucun front de réarmement
  assert(controller.state() == State::Latched);
  assert(!update(controller, 6, false, false));
  assert(!update(controller, 7, true, false));  // Réarmement sans départ
  assert(controller.state() == State::Idle);
  assert(!update(controller, 8, true, true));   // Départ refusé pendant réarmement
  assert(!update(controller, 9, false, true));   // Départ maintenu, pas de nouveau front
  assert(!update(controller, 10, false, false));
  assert(update(controller, 11, false, true));
  assert(!update(controller, 12, false, false, true, 200, false));
  assert(!update(controller, 13, true, false, false));

  Controller wrap;
  assert(!wrap.update({0xfffffff0u, 0xfffffff0u, true, true, false, false, 200}));
  assert(wrap.update({84, 0xfffffff0u, true, true, false, true, 200})); // âge = 100
  assert(!wrap.update({85, 0xfffffff0u, true, true, false, false, 200}));
}
#endif
