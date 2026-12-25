물류 창고의 운반 로봇은 바닥에 그은 선을 따라 움직입니다. 밝은 바닥과 어두운 선이 빛을 되돌려 보내는 정도의 차이를 읽습니다.

**핵심 개념: 바닥 반사율.** 밝고 어두운 바닥의 반사율 차이를 구분합니다.

## 준비물

- UNO R3
- 점퍼선
- TCRT5000 라인 추적 모듈(DO 출력)
- 흰 종이와 검은 테이프

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![라인 추적 모듈 핀 연결도](../assets/11_line.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

앞 장의 장애물 모듈과 원리가 같습니다. 달라지는 것은 거리를 고정한다는 점입니다. 높이가 일정하면 되돌아오는 빛의 양은 바닥의 색이 정합니다. 선의 경계에서는 센서가 흰색과 검은색을 함께 보므로 값이 흔들립니다.

> **꼭 확인하세요.** 5V 호환 TCRT5000 비교기 모듈의 DO 기준. 검정과 흰색 종이를 비교하세요. 모델에 따라 감지 시 LOW 또는 HIGH가 됩니다. 평상시와 감지 시 값을 비교하세요.

## 코드

```cpp
/* 라인 추적 모듈
   바닥의 밝고 어두움에 따른 DO 상태를 출력합니다. */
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

[스케치 파일 11_line.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/11_line/11_line.ino)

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

관찰 조건: 흰 종이, 검정 선, 경계

- 흰 종이 위에서 나오는 값을 적습니다
- 검은 선 위에서 값이 바뀝니다
- 경계를 천천히 지나며 값이 바뀌는 위치를 표시합니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/11_line` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 11_line.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/11_line.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/11_line/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/11_line/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 색을 바꿔도 값이 같다 | 바닥과의 높이가 1cm 안쪽인지, 감도 손잡이를 돌려 보기 |
| 흰색과 검은색이 거꾸로다 | 모듈마다 다릅니다. 측정한 결과를 기준으로 코드를 고칩니다 |

## 퀴즈

1. 라인 센서의 높이를 고정하는 이유는?
2. 모든 라인 모듈은 검정에서 HIGH인가요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

HIGH를 WHITE, LOW를 DARK로 표시하는 가설 코드를 만드세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/11_line.md)
- [13차시 활동지](../worksheets/session-13.md)
- [정답과 해설](../answers/11_line.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/11_line.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
