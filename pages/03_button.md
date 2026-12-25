키보드, 엘리베이터, 게임기. 가장 흔한 입력 장치는 버튼입니다. 누름과 뗌이라는 두 상태를 1과 0으로 읽어 봅니다.

**핵심 개념: 풀업과 논리 반전.** 누르면 접점이 연결됩니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 누름 버튼 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![버튼 핀 연결도](../assets/03_button.png)

| 보드 | 부품 |
| --- | --- |
| D2 | 2단자 스위치 한쪽 |
| GND | 스위치 반대쪽 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

`INPUT_PULLUP`은 보드 안의 저항으로 핀을 5V 쪽에 살짝 묶어 둡니다. 그래서 스위치가 열려 있으면 HIGH, 닫혀서 GND와 이어지면 LOW가 됩니다. 눌렀을 때 LOW가 나와 헷갈리기 쉬우므로, 코드에서 `== LOW`로 비교해 닫힘을 1로 바꾸었습니다. 금속 접점은 닿는 순간 아주 짧게 여러 번 튑니다. 한 번 눌렀는데 여러 번 센 것으로 나오는 까닭이며, 횟수를 셀 때는 잠깐 기다렸다 다시 읽는 디바운싱이 필요합니다.

> **꼭 확인하세요.** 모듈이 아닌 2단자 접점 기준. 접점이 닫히면 출력 1입니다. 버튼의 같은 쪽 두 다리는 이미 연결되어 있을 수 있습니다. 접점 튐 때문에 빠른 계수에는 디바운싱이 필요합니다.

## 코드

```cpp
/* 버튼
   버튼을 누르면 1, 떼면 0 을 출력합니다. */
const int SWITCH_PIN = 2;

void setup() {
  Serial.begin(9600);
  pinMode(SWITCH_PIN, INPUT_PULLUP);              // 누르지 않으면 HIGH
}

void loop() {
  int closed = (digitalRead(SWITCH_PIN) == LOW);  // 접점이 닫히면 1
  Serial.println(closed);
  delay(100);
}
```

[스케치 파일 03_button.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/03_button/03_button.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `pinMode(SWITCH_PIN, INPUT_PULLUP)` | 외부 저항 없이도 열린 상태를 HIGH로 유지합니다 |
| `digitalRead(SWITCH_PIN) == LOW` | LOW인지 비교한 결과를 참(1), 거짓(0)으로 얻습니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **접점 닫힘 1 / 열림 0** 입니다.

```text
0
1
```

관찰 조건: 누르지 않음, 누름, 뗌

- 누르지 않으면 0이 이어집니다
- 누르고 있는 동안 1이 이어집니다
- 떼면 다시 0이 됩니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/03_button` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 03_button.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/03_button.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/03_button/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/03_button/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 누르지 않아도 1이다 | 버튼의 같은 쪽 두 다리에 선을 꽂지 않았는지. 대각선 다리를 쓰면 안전합니다 |
| 눌러도 0이다 | 한쪽이 D2, 다른 쪽이 GND인지 |

## 퀴즈

1. INPUT_PULLUP에서 버튼을 누르면 핀은 무엇을 읽나요?
2. 누르지 않을 때 입력이 안정적인 이유는?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

누른 상태가 유지되는 동안 내장 LED를 켜세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/03_button.md)
- [05차시 활동지](../worksheets/session-05.md)
- [정답과 해설](../answers/03_button.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/03_button.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
