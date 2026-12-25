/* 토양 수분 모듈
   원시값만 출력합니다. 수분 % 가 아닙니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(200);
}
