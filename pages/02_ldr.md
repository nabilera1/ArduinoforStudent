해가 지면 가로등이 저절로 켜집니다. 사람이 시각을 맞춘 것이 아니라 빛의 양을 읽은 것입니다. 빛에 따라 저항이 달라지는 부품으로 밝기를 숫자로 바꿔 봅니다.

**핵심 개념: 저항 변화와 분압.** 빛을 받으면 저항이 변합니다. 분압점 전압으로 밝기 변화를 관찰합니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 조도 센서(LDR)
- 10kΩ 저항 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![조도 센서 LDR 핀 연결도](../assets/02_ldr.png)

| 보드 | 부품 |
| --- | --- |
| 5V | LDR 한쪽 |
| A0 | LDR 반대쪽 + 10kΩ 저항 한쪽 |
| GND | 10kΩ 저항 반대쪽 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

UNO는 저항을 직접 잴 수 없고 전압만 잴 수 있습니다. 그래서 LDR과 10kΩ 저항을 이어 5V를 나누어 갖게 합니다. 밝아져 LDR의 저항이 작아지면 가운데 지점의 전압이 올라가고 값도 커집니다. LDR과 저항의 자리를 바꾸면 결과도 반대가 됩니다.

> **꼭 확인하세요.** 이 연결에서는 밝을수록 값이 커집니다. lux 값은 아닙니다.

## 코드

```cpp
/* 조도 센서 LDR
   밝을수록 값이 커지는 분압 회로를 읽습니다. */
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

[스케치 파일 02_ldr.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/02_ldr/02_ldr.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(SENSOR_PIN)` | 나누어진 전압을 0–1023으로 읽습니다 |
| `Serial.println(raw)` | 값 하나를 한 줄로 보냅니다. Python은 이 줄바꿈을 한 기록의 끝으로 씁니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값(0–1023)** 입니다.

```text
230
780
```

관찰 조건: 가림, 실내, 손전등

- 손으로 완전히 가리면 값이 작아집니다
- 실내 조명에서는 가운데쯤의 값이 나옵니다. 교실마다 다릅니다
- 손전등을 비추면 값이 커집니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/02_ldr` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 02_ldr.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/02_ldr.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/02_ldr/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/02_ldr/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 밝은데 값이 작다 | LDR과 10kΩ의 자리가 바뀌지 않았는지 |
| 0 또는 1023에 붙어 있다 | A0가 두 부품이 만나는 지점에 꽂혔는지 |

## 퀴즈

1. 빛이 강해지면 이 회로의 A0 값은 어떻게 되나요?
2. ADC 숫자를 lux라고 불러도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

원시값과 명목 전압을 쉼표로 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/02_ldr.md)
- [04차시 활동지](../worksheets/session-04.md)
- [정답과 해설](../answers/02_ldr.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/02_ldr.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
