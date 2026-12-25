/* LM35 아날로그 온도
   LM35 전용 식입니다. TMP36 에는 쓰지 않습니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);
  float voltage = raw * 5.0 / 1024.0;   // V
  float c = voltage * 100.0;            // 10mV 마다 1°C
  Serial.println(c, 2);
  delay(500);
}
