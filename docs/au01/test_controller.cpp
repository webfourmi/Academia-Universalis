#include "Controller.h"
#include <cassert>
int main(){
 Controller c;
 assert(!c.update({0,0,true,true,true,200})); // held at boot
 assert(!c.update({1,1,true,true,false,200}));
 assert(c.update({2,2,true,true,true,200}));
 assert(!c.update({3,3,true,true,true,150}));
 assert(!c.update({4,4,true,true,true,200}));
 assert(!c.update({5,5,true,true,false,200}));
 assert(c.update({6,6,true,true,true,200}));
 assert(!c.update({107,6,true,true,false,200}));
 assert(!c.update({108,108,false,true,true,200}));
 assert(!c.update({109,109,true,false,false,200}));
 Controller wrap;
 assert(!wrap.update({0xfffffff0u,0xfffffff0u,true,true,false,200}));
 assert(wrap.update({24,0xfffffff0u,true,true,true,200}));
 assert(!wrap.update({85,0xfffffff0u,true,true,false,200}));
}
