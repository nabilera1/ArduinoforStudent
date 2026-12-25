/* 리드 스위치
   자석이 가까워져 접점이 닫히면 1 을 출력합니다. */
const int SWITCH_PIN = 2;

void setup() {
  Serial.begin(9600);
  pinMode(SWITCH_PIN, INPUT_PULLUP);              // 누르지 않으면 HIGH
}

void loop() {
  int closed = (digitalRead(SWITCH_PIN) == LOW);  // 접점이 닫히면 1
  Serial.println(closed);
  delay(100);
}
