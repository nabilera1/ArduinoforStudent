가스 경보기는 어떻게 냄새를 맡을까요? MQ-2는 안쪽을 뜨겁게 데운 뒤 공기 성분에 따라 달라지는 저항을 읽습니다. 이 장은 선생님의 시연이나 모의 데이터로 배웁니다.

**핵심 개념: 히터와 상대 측정.** 가열된 감지부의 저항 변화로 주변 상태를 비교합니다.

## 준비물

- UNO R3
- 점퍼선
- MQ-2 모듈
- 전류가 충분한 5V 전원

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![MQ-2 가스 모듈 핀 연결도](../assets/16_gas.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| A0 | AO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

MQ-2 안에는 작은 히터가 있어 전원을 넣은 직후에는 값이 계속 변합니다. 충분히 데워져 값이 안정된 뒤에야 비교할 수 있습니다. 온도와 습도에도 영향을 받고 여러 기체에 함께 반응하므로, 보정 없이 ppm이나 "안전"이라고 말할 수 없습니다.

> **꼭 확인하세요.** 히터 전류가 큰 5V 모듈입니다. 전원 용량과 제조사 예열 시간을 확인하세요. ppm이나 안전 판정값이 아닙니다. 가스·연기를 일부러 발생시키지 말고 히터를 만지지 마세요. 출력은 0–1023의 원시값이며 물리 단위로 보정된 수치가 아닙니다.

## 코드

```cpp
/* MQ-2 가스 모듈
   예열한 뒤 정상 실내 공기에서만 관찰합니다. ppm 이 아닙니다. */
const int SENSOR_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);   // 0~1023
  Serial.println(raw);
  delay(1000);
}
```

[스케치 파일 16_gas.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/16_gas/16_gas.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(SENSOR_PIN)` | 모듈의 AO 전압을 0–1023으로 읽습니다 |
| `Serial.println(raw)` | 단위가 없는 원시값을 그대로 출력합니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값(0–1023)** 입니다.

```text
180
142
```

관찰 조건: 예열 전후의 정상 실내 공기

- 전원을 넣은 직후의 값과 시각을 적습니다
- 예열하는 동안 값이 한 방향으로 움직입니다
- 안정된 뒤 정상 실내 공기의 값을 기준으로 삼습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/16_gas` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 16_gas.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/16_gas.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/16_gas/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/16_gas/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 센서가 따뜻하다 | 히터가 있어 정상입니다. 만지지 않습니다 |
| 보드가 꺼졌다 켜진다 | 히터 전류 때문에 전원이 부족하지 않은지 |

## 퀴즈

1. MQ-2 원시값을 바로 ppm이라 해도 되나요?
2. 실습을 위해 가스를 누출시켜도 되나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

원시값을 2초에 한 번 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/16_gas.md)
- [18차시 활동지](../worksheets/session-18.md)
- [정답과 해설](../answers/16_gas.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/16_gas.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
