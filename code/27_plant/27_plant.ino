/* 화분 수분 상태 안내
   같은 흙에서 잰 두 기준값으로 상대 지수를 만듭니다. 수분 함량 % 가 아닙니다. */
const int SENSOR_PIN = A0;
const int DRY_RAW = 800;                  // 마른 흙에서 직접 잰 값으로 바꾼다
const int WET_RAW = 400;                  // 젖은 흙에서 직접 잰 값으로 바꾼다
const float CHECK_BELOW = 30.0;

void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (DRY_RAW == WET_RAW) {               // 0 으로 나누게 되므로 멈춘다
    Serial.println("ERROR");
    delay(1000);
    return;
  }
  int raw = analogRead(SENSOR_PIN);
  float relative = 100.0 * (raw - DRY_RAW) / (WET_RAW - DRY_RAW);
  relative = constrain(relative, 0.0, 100.0);
  bool needsCheck = relative < CHECK_BELOW;
  digitalWrite(LED_BUILTIN, needsCheck ? HIGH : LOW);

  Serial.print(raw);
  Serial.print(',');
  Serial.print(relative, 1);
  Serial.print(',');
  Serial.println(needsCheck ? 1 : 0);
  delay(1000);
}
