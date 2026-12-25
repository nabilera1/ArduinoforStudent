/* SW-420 진동 모듈
   100ms 동안 한 번이라도 감지되면 1 을 출력합니다. */
const int SENSOR_PIN = 2;
const int ACTIVE_LEVEL = HIGH;            // 내 모듈이 흔들릴 때의 값으로 바꾼다
const unsigned long WINDOW_MS = 100;

void setup() {
  Serial.begin(9600);
  pinMode(SENSOR_PIN, INPUT);
}

void loop() {
  bool detected = false;
  unsigned long start = millis();

  while (millis() - start < WINDOW_MS) {
    if (digitalRead(SENSOR_PIN) == ACTIVE_LEVEL) detected = true;   // 한 번이라도 있었는지 기억
  }
  Serial.println(detected ? 1 : 0);
}
