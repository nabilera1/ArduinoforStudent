자전거 속도계는 바퀴살에 붙인 자석이 지나가는 횟수를 셉니다. 닿지 않아도 자석을 느끼는 센서로 자석의 두 극을 비교합니다.

**핵심 개념: 자기장과 극성.** 자기장에 따른 디지털 출력을 관찰합니다.

## 준비물

- UNO R3
- 점퍼선
- 디지털 홀 자기장 모듈
- 극을 표시한 자석

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![홀 자기장 모듈 핀 연결도](../assets/18_hall.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

전류가 흐르는 도체에 자기장을 걸면 옆 방향으로 작은 전압이 생깁니다(홀 효과). 모듈은 이 전압이 기준을 넘는지만 알려 줍니다. 한쪽 극에만 반응하는 소자, 한쪽 극에서 켜지고 반대 극에서 꺼지는 소자가 있어 자석을 뒤집으면 결과가 달라질 수 있습니다. 리드 스위치와 달리 움직이는 접점이 없어 빠른 회전을 세기에 좋습니다.

> **꼭 확인하세요.** 5V 호환 디지털 모듈 기준. 자석의 극에 따라 반응이 다릅니다. 모델에 따라 감지 시 LOW 또는 HIGH가 됩니다. 평상시와 감지 시 값을 비교하세요.

## 코드

```cpp
/* 홀 자기장 모듈
   자석을 가까이 하고 뒤집어 보며 출력을 비교합니다. */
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
```

[스케치 파일 18_hall.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/18_hall/18_hall.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `digitalRead(SENSOR_PIN)` | 모듈이 내보내는 LOW 또는 HIGH를 읽습니다 |
| `Serial.println(state)` | LOW는 0, HIGH는 1로 출력됩니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **핀 상태 LOW=0 / HIGH=1** 입니다.

```text
1
0
```

관찰 조건: 자석 멀리, N극, S극

- 자석이 멀 때의 값을 적습니다
- N극을 가까이 대고 값을 적습니다
- 자석을 뒤집어 S극으로 다시 잽니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/18_hall` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 18_hall.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/18_hall.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/18_hall/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/18_hall/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 어느 극에도 반응하지 않는다 | 센서의 글자가 있는 면에 자석을 대었는지, 더 가까이 대 보기 |
| 자석을 치워도 값이 그대로다 | 반대 극을 대야 돌아오는 소자인지 |

## 퀴즈

1. 자석을 뒤집으면 같은 결과일까요?
2. DO 값으로 자기장 세기를 알 수 있나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

LOW일 때 1을 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/18_hall.md)
- [20차시 활동지](../worksheets/session-20.md)
- [정답과 해설](../answers/18_hall.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/18_hall.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
