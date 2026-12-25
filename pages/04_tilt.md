휴대용 선풍기나 히터 가운데에는 넘어지면 저절로 꺼지는 제품이 있습니다. 기울어졌는지 아닌지만 알면 되는 일입니다. 작은 금속 구슬이 움직이는 기울기 스위치로 방향을 감지합니다.

**핵심 개념: 접점과 방향.** 기울이면 내부 접점 상태가 바뀝니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 2단자 기울기 스위치 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![기울기 스위치 핀 연결도](../assets/04_tilt.png)

| 보드 | 부품 |
| --- | --- |
| D2 | 2단자 스위치 한쪽 |
| GND | 스위치 반대쪽 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

`INPUT_PULLUP`은 보드 안의 저항으로 핀을 5V 쪽에 살짝 묶어 둡니다. 그래서 스위치가 열려 있으면 HIGH, 닫혀서 GND와 이어지면 LOW가 됩니다. 눌렀을 때 LOW가 나와 헷갈리기 쉬우므로, 코드에서 `== LOW`로 비교해 닫힘을 1로 바꾸었습니다. 기울기 스위치는 각도계가 아닙니다. 안의 구슬이 접점에 닿았는지만 알려 줍니다.

> **꼭 확인하세요.** 모듈이 아닌 2단자 접점 기준. 접점이 닫히면 출력 1입니다. 버튼의 같은 쪽 두 다리는 이미 연결되어 있을 수 있습니다. 접점 튐 때문에 빠른 계수에는 디바운싱이 필요합니다.

## 코드

```cpp
/* 기울기 스위치
   기울여 접점이 닫히면 1 을 출력합니다. */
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

[스케치 파일 04_tilt.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/04_tilt/04_tilt.ino)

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

관찰 조건: 수평, 왼쪽 기울임, 오른쪽 기울임

- 수평에서 0과 1 가운데 어느 값인지 먼저 기록합니다
- 한쪽으로 기울이면 값이 바뀝니다
- 경계 각도에서는 0과 1이 번갈아 나올 수 있습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/04_tilt` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 04_tilt.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/04_tilt.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/04_tilt/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/04_tilt/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 기울여도 변하지 않는다 | 스위치의 긴 방향으로 기울였는지, 더 크게 기울여도 같은지 |
| 값이 계속 튄다 | 경계 각도에 놓이지 않았는지, 점퍼선이 헐겁지 않은지 |

## 퀴즈

1. 기울기 스위치로 정확한 각도를 알 수 있나요?
2. 손을 움직이지 않아도 값이 튀는 이유는?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

닫힌 접점을 CLOSED, 열린 접점을 OPEN으로 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/04_tilt.md)
- [06차시 활동지](../worksheets/session-06.md)
- [정답과 해설](../answers/04_tilt.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/04_tilt.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
