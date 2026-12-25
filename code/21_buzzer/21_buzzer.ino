/* 수동 피에조 부저
   440Hz 소리를 짧게 되풀이합니다. 출력하는 수는 측정값이 아니라 명령값입니다. */
const int BUZZER_PIN = 8;
const int FREQUENCY = 440;                // Hz

void setup() {
  Serial.begin(9600);
}

void loop() {
  tone(BUZZER_PIN, FREQUENCY, 100);       // 100ms 동안 울림
  Serial.println(FREQUENCY);
  delay(500);
}
