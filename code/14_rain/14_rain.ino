/* 빗물 감지판
   판의 젖은 정도에 따른 원시값입니다. 강우량이 아닙니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(200);
}
