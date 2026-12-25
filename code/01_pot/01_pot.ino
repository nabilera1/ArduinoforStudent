/* 가변저항과 LED
   손잡이 위치를 읽어 LED 밝기로 바꿉니다. */
const int POT_PIN = A0;
const int LED_PIN = 9;               // ~ 표시가 있는 PWM 핀

void setup() {
  Serial.begin(9600);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int raw = analogRead(POT_PIN);             // 0~1023
  int pwm = map(raw, 0, 1023, 0, 255);       // 0~255 로 줄이기
  analogWrite(LED_PIN, pwm);
  Serial.println(raw);
  delay(100);
}
