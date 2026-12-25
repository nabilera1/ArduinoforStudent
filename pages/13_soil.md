화분에 물을 언제 줘야 할까요? 겉흙은 말랐어도 속은 젖어 있을 수 있습니다. 흙 속의 상태를 숫자로 비교합니다.

**핵심 개념: 센서별 기준값 보정.** 토양 상태에 따른 아날로그 출력 변화를 비교합니다.

## 준비물

- UNO R3
- 점퍼선
- 5V 호환 토양 수분 모듈
- 같은 흙을 담은 컵 3개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![토양 수분 모듈 핀 연결도](../assets/13_soil.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| A0 | AO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

저항식 센서는 두 전극 사이로 전기가 얼마나 잘 흐르는지를, 정전식 센서는 주변 물질의 성질을 전압으로 바꿉니다. 젖을수록 값이 작아지는 제품도 있고 커지는 제품도 있습니다. 그래서 마른 흙과 젖은 흙의 값을 직접 재어 두는 **보정**이 먼저입니다. 512라고 해서 수분이 50%인 것은 아닙니다.

> **꼭 확인하세요.** 5V 호환 모듈만 사용하세요. 건조·습윤 상태를 직접 보정해야 합니다. 저항식 전극은 장시간 전원 공급 시 부식됩니다. 보드는 물에 담그지 마세요. 출력은 0–1023의 원시값이며 물리 단위로 보정된 수치가 아닙니다.

## 코드

```cpp
/* 토양 수분 모듈
   원시값만 출력합니다. 수분 % 가 아닙니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(200);
}
```

[스케치 파일 13_soil.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/13_soil/13_soil.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(SENSOR_PIN)` | 모듈의 AO 전압을 0–1023으로 읽습니다 |
| `Serial.println(raw)` | 단위가 없는 원시값을 그대로 출력합니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값(0–1023)** 입니다.

```text
780
420
```

관찰 조건: 같은 흙의 건조, 약간 젖음, 더 젖음

- 마른 흙의 값을 세 번 재어 평균을 구합니다
- 물을 조금 넣고 섞은 뒤 다시 잽니다. 커졌나요, 작아졌나요?
- 꽂는 깊이가 달라지면 같은 흙에서도 값이 바뀝니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/13_soil` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 13_soil.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/13_soil.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/13_soil/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/13_soil/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 흙에 꽂아도 1023 또는 0이다 | AO를 쓰는지, 전극이 충분히 들어갔는지 |
| 며칠 뒤 값이 달라졌다 | 저항식 전극은 녹이 습니다. 측정할 때만 전원을 넣기 |

## 퀴즈

1. ADC 500이면 수분 50%인가요?
2. 흙 종류도 바꾸며 물만의 영향을 비교할 수 있나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

측정 간격을 1초로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/13_soil.md)
- [15차시 활동지](../worksheets/session-15.md)
- [정답과 해설](../answers/13_soil.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/13_soil.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
