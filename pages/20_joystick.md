게임기의 엄지손가락 스틱 안에는 1장에서 쓴 가변저항이 두 개 들어 있습니다. 가로와 세로, 누름까지 세 값을 한꺼번에 읽습니다.

**핵심 개념: 두 축과 버튼.** 두 가변저항으로 X/Y 위치를 읽고 버튼도 확인합니다.

## 준비물

- UNO R3
- 점퍼선
- 2축 조이스틱 모듈

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![조이스틱 핀 연결도](../assets/20_joystick.png)

| 보드 | 부품 |
| --- | --- |
| 5V | +5V |
| GND | GND |
| A0 | VRx |
| A1 | VRy |
| D2 | SW |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

손을 떼면 스틱이 가운데로 돌아오지만 값이 정확히 512는 아닙니다. 부품마다 498일 수도 520일 수도 있습니다. 그래서 게임에서는 가운데 근처의 작은 변화를 무시하는 구간(데드존)을 둡니다. 값이 세 개이므로 쉼표로 이어 한 줄로 보내고, Python은 이 쉼표를 기준으로 나눕니다.

> **꼭 확인하세요.** 출력 열: X,Y,버튼. 중앙값은 정확히 512가 아닐 수 있습니다.

## 코드

```cpp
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
```

[스케치 파일 20_joystick.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/20_joystick/20_joystick.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(X_PIN)` | 가로 방향 위치를 읽습니다 |
| `Serial.print(',')` | 줄을 바꾸지 않고 구분 기호만 보냅니다 |
| `Serial.println(pressed)` | 마지막 값에서 줄을 바꿔 한 기록을 끝냅니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **X·Y ADC, 누름 1 / 뗌 0** 입니다.

```text
512,510,0
1023,498,1
```

관찰 조건: 중앙, 좌우, 상하 및 누름

- 손을 뗀 상태의 X, Y를 적습니다. 512가 아니어도 됩니다
- 끝까지 밀면 0 또는 1023에 가까워집니다
- 스틱을 누르면 셋째 값이 1이 됩니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/20_joystick` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 20_joystick.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/20_joystick.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/20_joystick/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/20_joystick/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| X와 Y가 바뀌었다 | 모듈을 놓은 방향이 다를 수 있습니다. VRx와 VRy를 확인하기 |
| 누름이 항상 0이다 | SW가 D2인지, INPUT_PULLUP으로 설정했는지 |

## 퀴즈

1. 중앙값이 꼭 512인가요?
2. X와 Y를 바꾸면 어떤 변화가 있나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

X 출력 방향을 반대로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/20_joystick.md)
- [22차시 활동지](../worksheets/session-22.md)
- [정답과 해설](../answers/20_joystick.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/20_joystick.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
