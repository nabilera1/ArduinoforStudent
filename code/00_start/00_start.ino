/* 처음 만나는 아두이노
   보드에 붙어 있는 LED 를 1초 켜고 1초 끕니다. 배선이 필요 없습니다. */
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);     // 전원을 켜면 한 번만 실행
}

void loop() {                       // 계속 되풀이
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);                      // 1000ms = 1초
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
