로봇 청소기는 벽에 부딪히기 전에 방향을 바꿉니다. 적외선을 비추고 되돌아오는 빛이 있는지로 가까운 물체를 알아봅니다.

**핵심 개념: 적외선 반사와 임계값.** 반사된 적외선으로 가까운 물체를 감지합니다.

## 준비물

- UNO R3
- 점퍼선
- 적외선 장애물 모듈(DO 출력)
- 흰 종이와 검은 종이

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![적외선 장애물 모듈 핀 연결도](../assets/10_obstacle.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

모듈의 한쪽 소자는 적외선을 내보내고, 다른 쪽 소자는 되돌아온 빛을 받습니다. 받은 양이 정해 둔 기준을 넘으면 출력이 바뀝니다. 기준은 모듈의 작은 손잡이로 정합니다. 알 수 있는 것은 "기준을 넘었는가"이지 거리가 아닙니다. 이런 모듈은 감지했을 때 **LOW**를 내보내는 경우가 많습니다.

> **꼭 확인하세요.** 5V 호환 VCC/GND/OUT 모듈 기준. 색과 주변광에 따라 감도가 달라집니다. 모델에 따라 감지 시 LOW 또는 HIGH가 됩니다. 평상시와 감지 시 값을 비교하세요.

## 코드

```cpp
/* 적외선 장애물 모듈
   모듈의 DO/OUT 상태를 그대로 출력합니다. 감지할 때 LOW 인 제품이 많습니다. */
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

[스케치 파일 10_obstacle.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/10_obstacle/10_obstacle.ino)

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

관찰 조건: 흰 종이, 검정 종이, 거리 변화

- 아무것도 없을 때의 값을 먼저 적습니다
- 흰 종이를 가까이 대면 값이 바뀝니다
- 검은 종이는 더 가까이 가야 바뀌거나 바뀌지 않습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/10_obstacle` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 10_obstacle.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/10_obstacle.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/10_obstacle/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/10_obstacle/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 계속 감지 상태다 | 감도 손잡이를 조금씩 돌려 보기, 햇빛이 직접 들어오지 않는지 |
| 모듈의 불은 바뀌는데 값은 그대로다 | DO가 D2에 연결되었는지 |

## 퀴즈

1. 같은 거리에서 물체 색에 따라 결과가 달라질까요?
2. DO 값만으로 정확한 cm를 알 수 있나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

LOW를 감지 상태 1로 바꾸어 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/10_obstacle.md)
- [12차시 활동지](../worksheets/session-12.md)
- [정답과 해설](../answers/10_obstacle.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/10_obstacle.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
