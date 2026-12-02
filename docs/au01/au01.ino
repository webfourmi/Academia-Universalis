// Diagnostic prototype ONLY. No motor actuation. Keep motor power disconnected.
#include "Controller.h"
Controller controller;
const uint8_t outputs[]={5,6,9,10};
void setup(){
  for(auto pin:outputs){digitalWrite(pin,LOW);pinMode(pin,OUTPUT);}
  pinMode(8,INPUT_PULLUP);pinMode(12,INPUT_PULLUP);
  Serial.begin(115200);
}
void loop(){
  // No sensor adapter yet: deliberately invalid, fail closed.
  uint32_t now=millis();
  Input in={now,now,false,digitalRead(8)==HIGH,digitalRead(12)==LOW,0};
  bool request=controller.update(in);
  for(auto pin:outputs) digitalWrite(pin,LOW);
  static uint32_t last=0;
  if(uint32_t(now-last)>=250){last=now;Serial.println(request?"REQUEST (diagnostic only)":"STOP");}
}
