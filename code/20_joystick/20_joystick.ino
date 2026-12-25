/* 조이스틱
   X, Y, 누름을 쉼표로 이어 한 줄에 출력합니다. */
const int X_PIN = A0;
const int Y_PIN = A1;
const int SW_PIN = 2;

void setup() {
  Serial.begin(9600);
  pinMode(SW_PIN, INPUT_PULLUP);
}

void loop() {
  int x = analogRead(X_PIN);
  int y = analogRead(Y_PIN);
  int pressed = (digitalRead(SW_PIN) == LOW);

  Serial.print(x);
  Serial.print(',');
  Serial.print(y);
  Serial.print(',');
  Serial.println(pressed);
  delay(100);
}
