/* 소리 센서 AO
   50ms 동안의 최댓값과 최솟값 차이를 출력합니다. dB 가 아닙니다. */
const int SENSOR_PIN = A0;
const unsigned long WINDOW_MS = 50;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int low = 1023;
  int high = 0;
  unsigned long start = millis();

  while (millis() - start < WINDOW_MS) {   // 짧은 시간 동안 되도록 많이 읽는다
    int raw = analogRead(SENSOR_PIN);
    if (raw < low) low = raw;
    if (raw > high) high = raw;
  }
  Serial.println(high - low);
}
