/* TTP223 터치
   손가락이 닿으면 출력이 바뀝니다. */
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
