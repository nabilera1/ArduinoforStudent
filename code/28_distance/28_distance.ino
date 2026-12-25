/* 책상 위 거리 안내 장치
   20cm 보다 가까우면 짧은 소리를 냅니다. 안전 장치로 쓰지 않습니다. */
const int TRIG_PIN = 9;
const int ECHO_PIN = 10;
const int BUZZER_PIN = 8;
const float ALERT_CM = 20.0;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long us = pulseIn(ECHO_PIN, HIGH, 30000);
  if (us == 0) {                          // 측정 실패는 거리와 구분한다
    Serial.println("TIMEOUT");
  } else {
    float cm = us * 0.0343 / 2.0;
    if (cm < ALERT_CM) tone(BUZZER_PIN, 880, 80);
    Serial.println(cm, 2);
  }
  delay(200);
}
