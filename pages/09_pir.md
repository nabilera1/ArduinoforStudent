화장실에 들어서면 불이 켜지고, 가만히 앉아 있으면 꺼져 버린 적이 있나요? 이 센서가 사람을 보는 것이 아니라 움직임을 보기 때문입니다.

**핵심 개념: 움직임과 존재의 차이.** 적외선 변화로 움직임을 감지합니다. 정지한 사람의 존재를 항상 알 수는 없습니다.

## 준비물

- UNO R3
- 점퍼선
- HC-SR501 PIR 모듈

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![PIR 인체 움직임 핀 연결도](../assets/09_pir.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

사람의 몸은 눈에 보이지 않는 적외선을 냅니다. PIR 센서는 두 구역에 들어오는 적외선의 **차이가 변할 때** 반응합니다. 그래서 지나가는 사람은 잘 감지하지만, 가만히 있는 사람은 없는 것과 같습니다. 모듈에는 감도와 유지 시간을 바꾸는 작은 손잡이 두 개가 있습니다.

> **꼭 확인하세요.** HC-SR501 모듈 기준. 전원을 넣고 약 1분 안정화한 뒤 관찰하세요. 모델에 따라 감지 시 LOW 또는 HIGH가 됩니다. 평상시와 감지 시 값을 비교하세요.

## 코드

```cpp
/* PIR 인체 움직임
   전원을 넣고 약 1분 기다린 뒤 관찰합니다. */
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

[스케치 파일 09_pir.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/09_pir/09_pir.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `digitalRead(SENSOR_PIN)` | 모듈이 내보내는 LOW 또는 HIGH를 읽습니다 |
| `Serial.println(state)` | LOW는 0, HIGH는 1로 출력됩니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **핀 상태 LOW=0 / HIGH=1** 입니다.

```text
0
1
```

관찰 조건: 빈 공간, 지나감, 가만히 서기

- 1분 동안 아무도 움직이지 않으면 0이 이어집니다
- 앞을 지나가면 1이 되고 몇 초 동안 유지됩니다
- 가만히 서 있으면 다시 0이 됩니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/09_pir` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 09_pir.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/09_pir.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/09_pir/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/09_pir/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 계속 1이다 | 전원을 넣고 1분이 지났는지, 유지 시간 손잡이가 너무 길게 돌아가 있지 않은지 |
| 반응이 없다 | 센서 앞을 가로질러 움직였는지. 정면으로 다가오면 감지가 약합니다 |

## 퀴즈

1. PIR 출력 HIGH이면 정확한 인원수를 알 수 있나요?
2. 전원 직후 값으로 결론을 내려도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

출력 HIGH일 때 내장 LED를 켜세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/09_pir.md)
- [11차시 활동지](../worksheets/session-11.md)
- [정답과 해설](../answers/09_pir.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/09_pir.pptx)
- [참고 문서](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor/using-a-pir-w-arduino)
