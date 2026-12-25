/* 라인 추적 모듈
   바닥의 밝고 어두움에 따른 DO 상태를 출력합니다. */
const int SENSOR_PIN = 2;

void setup() {
  Serial.begin(9600);
  pinMode(SENSOR_PIN, INPUT);
}

void loop() {
  int state = digitalRead(SENSOR_PIN);   // LOW=0, HIGH=1
  Serial.println(state);
  delay(200);
}
