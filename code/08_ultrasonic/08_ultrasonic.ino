/* HC-SR04 초음파 거리
   소리가 갔다가 돌아온 시간으로 거리를 계산합니다. */
const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);                      // 10us 동안 켜면 초음파를 쏜다
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long us = pulseIn(ECHO_PIN, HIGH, 30000); // 최대 30ms 기다림
  if (us == 0) Serial.println("TIMEOUT");            // 돌아온 소리가 없음
  else Serial.println(us * 0.0343 / 2.0, 2);         // cm
  delay(200);
}
