/* MQ-2 가스 모듈
   예열한 뒤 정상 실내 공기에서만 관찰합니다. ppm 이 아닙니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(1000);
}
