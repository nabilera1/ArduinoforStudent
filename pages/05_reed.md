창문이 열리면 울리는 경보기, 덮개를 닫으면 꺼지는 노트북 화면. 자석이 가까이 있는지로 열림과 닫힘을 압니다. 유리관 안의 얇은 금속이 자석에 끌려 붙는 리드 스위치를 써 봅니다.

**핵심 개념: 자석과 접점.** 자석이 가까워지면 접점 상태가 바뀝니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 2단자 리드 스위치 1개
- 작은 자석

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![리드 스위치 핀 연결도](../assets/05_reed.png)

| 보드 | 부품 |
| --- | --- |
| D2 | 2단자 스위치 한쪽 |
| GND | 스위치 반대쪽 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

`INPUT_PULLUP`은 보드 안의 저항으로 핀을 5V 쪽에 살짝 묶어 둡니다. 그래서 스위치가 열려 있으면 HIGH, 닫혀서 GND와 이어지면 LOW가 됩니다. 눌렀을 때 LOW가 나와 헷갈리기 쉬우므로, 코드에서 `== LOW`로 비교해 닫힘을 1로 바꾸었습니다. 리드 스위치에는 자석이 가까울 때 닫히는 제품과 열리는 제품이 있습니다. 내 부품이 어느 쪽인지 먼저 확인하세요.

> **꼭 확인하세요.** 모듈이 아닌 2단자 접점 기준. 접점이 닫히면 출력 1입니다. 버튼의 같은 쪽 두 다리는 이미 연결되어 있을 수 있습니다. 접점 튐 때문에 빠른 계수에는 디바운싱이 필요합니다.

## 코드

```cpp
/* 리드 스위치
   자석이 가까워져 접점이 닫히면 1 을 출력합니다. */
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

[스케치 파일 05_reed.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/05_reed/05_reed.ino)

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

관찰 조건: 자석 멀리, 가까이, 다시 멀리

- 자석이 멀면 한쪽 값이 이어집니다
- 자석을 가까이 대면 값이 바뀝니다. 바뀐 거리를 자로 재어 적습니다
- 자석을 다시 멀리하면 원래 값으로 돌아옵니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/05_reed` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 05_reed.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/05_reed.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/05_reed/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/05_reed/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 자석을 대도 변하지 않는다 | 자석의 방향을 돌리거나 스위치의 옆면에 대어 보기 |
| 유리관이 깨졌다 | 사용을 멈추고 선생님께 알리기. 다리를 구부릴 때는 유리에서 떨어진 곳을 잡습니다 |

## 퀴즈

1. 리드 스위치는 전원 단자가 필요한가요?
2. 자석을 가까이 했을 때 항상 닫히나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

닫힌 접점일 때 내장 LED를 켜세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/05_reed.md)
- [07차시 활동지](../worksheets/session-07.md)
- [정답과 해설](../answers/05_reed.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/05_reed.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
