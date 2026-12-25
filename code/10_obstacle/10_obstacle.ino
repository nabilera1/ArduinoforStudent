/* 적외선 장애물 모듈
   모듈의 DO/OUT 상태를 그대로 출력합니다. 감지할 때 LOW 인 제품이 많습니다. */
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
