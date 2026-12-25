/* 불꽃 적외선 센서
   적외선 반응만 관찰합니다. 불을 피우지 않습니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(200);
}
