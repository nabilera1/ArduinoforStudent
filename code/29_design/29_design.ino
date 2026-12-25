/* 생활 문제 해결과 검증
   자동 조명을 개선하는 출발점입니다. 기준값을 우리 교실에 맞게 고칩니다. */
const int SENSOR_PIN = A0;
const int LED_PIN = 9;
const int ON_BELOW = 300;    // 이 값보다 어두우면 켠다
const int OFF_ABOVE = 700;   // 이 값보다 밝으면 끈다

bool lampOn = false;         // loop 가 다시 돌아도 기억해야 하므로 바깥에 둔다

void setup() {
  Serial.begin(9600);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);

  if (!lampOn && raw < ON_BELOW) lampOn = true;
  if (lampOn && raw > OFF_ABOVE) lampOn = false;
  digitalWrite(LED_PIN, lampOn ? HIGH : LOW);

  Serial.print(raw);
  Serial.print(',');
  Serial.println(lampOn ? 1 : 0);
  delay(200);
}
