/* SG90 서보 모터
   30도, 90도, 150도를 차례로 명령합니다. 서보 전원은 외부 5V 를 씁니다. */
#include <Servo.h>

const int SERVO_PIN = 9;
const int ANGLES[] = {30, 90, 150};
Servo servo;

void setup() {
  Serial.begin(9600);
  servo.attach(SERVO_PIN);
}

void loop() {
  for (int i = 0; i < 3; i++) {
    int angle = ANGLES[i];
    servo.write(angle);                   // 목표 각도 명령
    Serial.println(angle);                // 명령값이며 실제 각도를 잰 것이 아님
    delay(1000);
  }
}
