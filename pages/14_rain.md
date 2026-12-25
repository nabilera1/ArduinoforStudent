비가 오기 시작하면 저절로 움직이는 자동차 와이퍼. 유리에 물이 묻었는지 어떻게 알까요? 물방울이 닿으면 값이 바뀌는 판으로 실험합니다.

**핵심 개념: 전도도와 표면 상태.** 판 위의 물에 따라 전도도와 출력이 변합니다.

## 준비물

- UNO R3
- 점퍼선
- 빗물 감지판과 변환 보드(AO)
- 스포이트와 마른 천

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![빗물 감지판 핀 연결도](../assets/14_rain.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| A0 | AO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

판에는 서로 닿지 않는 두 줄의 금속 무늬가 있습니다. 물방울이 두 줄에 걸치면 전기가 조금 흐릅니다. 물에 녹은 물질에 따라서도 달라지므로 비가 온 양을 뜻하지 않습니다. 젖었는지 말랐는지를 비교하는 데 씁니다.

> **꼭 확인하세요.** 센서판과 변환 보드로 된 AO 모듈 기준. 강우량 mm를 측정하지 않습니다. 측정 후 전원을 끄고 판을 말리세요. 출력은 0–1023의 원시값이며 물리 단위로 보정된 수치가 아닙니다.

## 코드

```cpp
/* 빗물 감지판
   판의 젖은 정도에 따른 원시값입니다. 강우량이 아닙니다. */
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

[스케치 파일 14_rain.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/14_rain/14_rain.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(SENSOR_PIN)` | 모듈의 AO 전압을 0–1023으로 읽습니다 |
| `Serial.println(raw)` | 단위가 없는 원시값을 그대로 출력합니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값(0–1023)** 입니다.

```text
1010
560
```

관찰 조건: 마른 판, 작은 물방울, 닦은 판

- 마른 판의 값을 먼저 적습니다. 1023 가까이인 제품이 많습니다
- 물방울을 하나씩 떨어뜨리며 값의 변화를 적습니다
- 마른 천으로 닦으면 처음 값에 가까워집니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/14_rain` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 14_rain.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/14_rain.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/14_rain/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/14_rain/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 닦아도 처음 값으로 돌아오지 않는다 | 무늬 사이에 물기가 남지 않았는지 |
| 변환 보드가 젖었다 | 바로 전원을 뽑고 완전히 말리기. 물은 판에만 닿아야 합니다 |

## 퀴즈

1. 이 판이 강우량 mm를 측정하나요?
2. 사용 뒤 판을 닦는 이유는?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

ADC 값을 전압으로만 출력하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/14_rain.md)
- [16차시 활동지](../worksheets/session-16.md)
- [정답과 해설](../answers/14_rain.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/14_rain.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
