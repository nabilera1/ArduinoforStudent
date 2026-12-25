오디오의 음량 손잡이와 무드등의 밝기 손잡이는 같은 부품입니다. 손잡이를 돌린 만큼 숫자로 읽고, 그 숫자로 LED 밝기를 바꿔 봅니다.

**핵심 개념: 전압 분배와 PWM.** 전압 분배로 만든 입력값을 PWM 밝기로 바꿉니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 10kΩ 가변저항
- LED 1개
- 330Ω 저항 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![가변저항과 LED 핀 연결도](../assets/01_pot.png)

| 보드 | 부품 |
| --- | --- |
| 5V | 10kΩ 가변저항 끝단 |
| GND | 가변저항 반대 끝단 |
| A0 | 가변저항 와이퍼(가운데 다리) |
| D9 | 330Ω → LED 양극 |
| GND | LED 음극 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

가변저항의 가운데 다리에는 0V와 5V 사이의 전압이 나옵니다. UNO는 이 전압을 1024단계로 나누어 0–1023의 수로 바꿉니다(ADC). 512라면 `512 × 5 / 1024`로 약 2.5V입니다. 반대로 밝기를 바꿀 때는 LED를 아주 빠르게 켜고 끄면서 켜져 있는 시간의 비율을 바꿉니다(PWM). `analogWrite`의 0–255가 그 비율입니다.

> **꼭 확인하세요.** LED 긴 다리는 보통 양극입니다. PWM은 켜짐 시간 비율입니다.

## 코드

```cpp
/* 가변저항과 LED
   손잡이 위치를 읽어 LED 밝기로 바꿉니다. */
const int POT_PIN = A0;
const int LED_PIN = 9;               // ~ 표시가 있는 PWM 핀

void setup() {
  Serial.begin(9600);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int raw = analogRead(POT_PIN);             // 0~1023
  int pwm = map(raw, 0, 1023, 0, 255);       // 0~255 로 줄이기
  analogWrite(LED_PIN, pwm);
  Serial.println(raw);
  delay(100);
}
```

[스케치 파일 01_pot.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/01_pot/01_pot.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(POT_PIN)` | A0의 전압을 0–1023으로 읽습니다 |
| `map(raw, 0, 1023, 0, 255)` | 0–1023을 0–255 범위로 옮깁니다 |
| `analogWrite(LED_PIN, pwm)` | 켜져 있는 시간의 비율을 바꿉니다. ~ 표시가 있는 핀에서만 됩니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값** 입니다.

```text
512
768
```

관찰 조건: 손잡이 최소, 중간, 최대

- 손잡이를 끝까지 돌리면 0 가까이, 반대쪽 끝에서는 1023 가까이 나옵니다
- 가운데에서 512 근처이고 LED도 중간 밝기입니다
- 손을 떼어도 값이 1–2 정도 흔들릴 수 있습니다. 고장이 아닙니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/01_pot` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 01_pot.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/01_pot.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/01_pot/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/01_pot/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 손잡이를 돌려도 값이 그대로다 | 가운데 다리가 A0에 연결되었는지 |
| LED가 켜지지 않는다 | 긴 다리(양극)가 저항 쪽인지, 음극이 GND인지 |

## 퀴즈

1. ADC 512는 대략 몇 V인가요?
2. LED 저항을 빼도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

최대 PWM 값을 128로 제한하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/01_pot.md)
- [03차시 활동지](../worksheets/session-03.md)
- [정답과 해설](../answers/01_pot.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/01_pot.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
