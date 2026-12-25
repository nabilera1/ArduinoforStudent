공장이나 보일러에는 불꽃이 내는 빛을 살피는 장치가 있습니다. 이 센서는 불 자체가 아니라 특정한 적외선에 반응합니다. 그래서 불이 아닌 것에도 속습니다.

**핵심 개념: 적외선 반응과 오감지.** 특정 적외선 파장에 대한 반응을 관찰합니다.

## 준비물

- UNO R3
- 점퍼선
- AO 출력이 있는 불꽃 적외선 모듈
- 교사가 준비한 적외선 광원(리모컨 등)

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![불꽃 적외선 센서 핀 연결도](../assets/15_flame.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| A0 | AO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

불꽃은 눈에 보이는 빛과 함께 적외선을 냅니다. 이 센서는 그 가운데 일부 파장에 민감합니다. 햇빛과 백열전구, 리모컨에서도 비슷한 적외선이 나오므로 반응했다고 해서 불이 났다고 말할 수 없습니다. 실제 화재 감지기는 연기, 열, 여러 파장을 함께 살핍니다.

> **꼭 확인하세요.** 5V 호환 AO 모듈 기준. 화재 경보용으로 사용하지 마세요. 학생 실습에서는 불을 피우지 말고 적외선 광원에 대한 반응을 관찰하세요. 출력은 0–1023의 원시값이며 물리 단위로 보정된 수치가 아닙니다.

## 코드

```cpp
/* 불꽃 적외선 센서
   적외선 반응만 관찰합니다. 불을 피우지 않습니다. */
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

[스케치 파일 15_flame.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/15_flame/15_flame.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `analogRead(SENSOR_PIN)` | 모듈의 AO 전압을 0–1023으로 읽습니다 |
| `Serial.println(raw)` | 단위가 없는 원시값을 그대로 출력합니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값(0–1023)** 입니다.

```text
1005
310
```

관찰 조건: 교사 준비 적외선 광원 유무

- 광원이 없을 때의 값을 적습니다
- 리모컨을 센서 쪽으로 누르면 값이 순간 바뀝니다
- 창가로 옮기면 햇빛만으로도 값이 달라집니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/15_flame` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 15_flame.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/15_flame.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/15_flame/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/15_flame/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 리모컨에 반응이 없다 | 센서 앞 가까이에서 버튼을 길게 눌렀는지 |
| 값이 계속 한쪽 끝이다 | 햇빛이 직접 들어오지 않는지 |

## 퀴즈

1. 적외선 반응이면 실제 화재라고 판단할 수 있나요?
2. 실습에서 라이터로 시험해야 하나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

측정 간격을 500ms로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/15_flame.md)
- [17차시 활동지](../worksheets/session-17.md)
- [정답과 해설](../answers/15_flame.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/15_flame.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
