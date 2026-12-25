박쥐는 소리를 내고 되돌아오는 메아리로 벽을 피합니다. 자동차의 후방 감지기도 같은 방법을 씁니다. 사람이 들을 수 없는 높은 소리로 거리를 재어 봅니다.

**핵심 개념: 왕복 시간과 거리.** 초음파가 돌아오는 시간을 재어 왕복 거리를 2로 나눕니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- HC-SR04 초음파 센서
- 30cm 자와 평평한 판

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![HC-SR04 초음파 거리 핀 연결도](../assets/08_ultrasonic.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D9 | TRIG |
| D10 | ECHO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

소리는 실온에서 1초에 약 343m, 곧 1마이크로초에 0.0343cm를 갑니다. `pulseIn`은 소리가 나갔다가 돌아올 때까지의 시간을 재므로, 속력을 곱하면 왕복 거리가 됩니다. 그래서 2로 나눕니다. 30ms 안에 메아리가 없으면 `pulseIn`은 0을 돌려주는데, 이것은 거리가 0이라는 뜻이 아니라 **재지 못했다**는 뜻입니다.

> **꼭 확인하세요.** 출력 단위 cm. UNO R3의 5V 논리 기준입니다. 3.3V 보드는 ECHO 전압 변환이 필요합니다. 부드럽거나 기울어진 표면에서는 반사가 약합니다.

## 코드

```cpp
/* HC-SR04 초음파 거리
   소리가 갔다가 돌아온 시간으로 거리를 계산합니다. */
const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);                      // 10us 동안 켜면 초음파를 쏜다
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long us = pulseIn(ECHO_PIN, HIGH, 30000); // 최대 30ms 기다림
  if (us == 0) Serial.println("TIMEOUT");            // 돌아온 소리가 없음
  else Serial.println(us * 0.0343 / 2.0, 2);         // cm
  delay(200);
}
```

[스케치 파일 08_ultrasonic.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/08_ultrasonic/08_ultrasonic.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `pulseIn(ECHO_PIN, HIGH, 30000)` | ECHO가 HIGH로 있는 시간을 마이크로초로 잽니다. 30ms가 지나면 포기합니다 |
| `if (us == 0)` | 재지 못한 경우를 먼저 갈라 냅니다 |
| `us * 0.0343 / 2.0` | 시간 × 속력 ÷ 2 = 한쪽 거리 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **cm** 입니다.

```text
20.00
31.25
```

관찰 조건: 평평한 판 10, 20, 30cm

- 판을 10, 20, 30cm에 놓으면 자로 잰 값과 가까운 수가 나옵니다
- 판을 비스듬히 기울이면 값이 커지거나 `TIMEOUT`이 나옵니다
- 스웨터처럼 부드러운 천은 소리를 삼켜 재기 어렵습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/08_ultrasonic` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 08_ultrasonic.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/08_ultrasonic.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/08_ultrasonic/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/08_ultrasonic/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| TIMEOUT만 나온다 | TRIG가 D9, ECHO가 D10인지, 앞에 평평한 물체가 있는지 |
| 값이 크게 튄다 | 센서 옆 책상 면이나 손에 반사되지 않는지 |

## 퀴즈

1. 거리 계산에서 왜 2로 나누나요?
2. TIMEOUT을 거리 0으로 처리해도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

유효 거리의 소수 자릿수를 1자리로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/08_ultrasonic.md)
- [10차시 활동지](../worksheets/session-10.md)
- [정답과 해설](../answers/08_ultrasonic.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/08_ultrasonic.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
