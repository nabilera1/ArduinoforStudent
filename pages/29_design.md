마지막 장에서는 앞의 작품 하나를 골라 우리 교실의 문제에 맞게 고칩니다. 한 번 움직인 것으로 끝내지 않고, 다른 사람도 같은 결과를 얻을 수 있는지 확인합니다.

**핵심 개념: 재현 가능한 시험과 개선.** 문제를 정의하고 정상·경계·오류 조건으로 작품을 검증합니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 조도 센서(LDR)
- 10kΩ 저항 1개
- LED 1개
- 330Ω 저항 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![생활 문제 해결과 검증 핀 연결도](../assets/29_design.png)

| 보드 | 부품 |
| --- | --- |
| 5V | LDR 한쪽 |
| GND | 10kΩ 저항 반대쪽 |
| A0 | LDR + 10kΩ 접점 |
| D9 | 330Ω → LED 양극 |
| GND | LED 음극 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

좋은 작품은 잘 될 때의 영상이 아니라 **시험표**로 설명합니다. 누가 어떤 상황에서 쓰는지, 무엇이 되면 성공인지 먼저 적습니다. 그다음 정상, 경계, 오류 조건을 정하고 조건마다 세 번 이상 되풀이합니다. 실패한 조건을 숨기지 않고 고친 까닭을 남기면, 그 기록이 다음 사람의 출발점이 됩니다. 아래 회로와 코드는 26장의 자동 조명을 개선하는 예입니다.

## 코드

```cpp
/* 생활 문제 해결과 검증
   자동 조명을 개선하는 출발점입니다. 기준값을 우리 교실에 맞게 고칩니다. */
const int SENSOR_PIN = A0;
const int LED_PIN = 9;
const int ON_BELOW = 300;    // 이 값보다 어두우면 켠다
const int OFF_ABOVE = 700;   // 이 값보다 밝으면 끈다

bool lampOn = false;         // loop 가 다시 돌아도 기억해야 하므로 바깥에 둔다

void setup() {
  Serial.begin(9600);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);

  if (!lampOn && raw < ON_BELOW) lampOn = true;
  if (lampOn && raw > OFF_ABOVE) lampOn = false;
  digitalWrite(LED_PIN, lampOn ? HIGH : LOW);

  Serial.print(raw);
  Serial.print(',');
  Serial.println(lampOn ? 1 : 0);
  delay(200);
}
```

[스케치 파일 29_design.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/29_design/29_design.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `bool lampOn = false;` | 지금 켜져 있는지를 loop 바깥에 기억합니다 |
| `!lampOn && raw < ON_BELOW` | 꺼져 있고, 충분히 어두울 때만 켭니다 |
| `lampOn && raw > OFF_ABOVE` | 켜져 있고, 충분히 밝을 때만 끕니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값, 켜짐 1 / 꺼짐 0** 입니다.

```text
280,1
720,0
```

관찰 조건: 정상, 경계, 오류

- 정상: 밝을 때와 어두울 때 기대한 대로 동작하는지 세 번씩 확인합니다
- 경계: 300과 700 바로 위아래의 값에서 상태를 적습니다
- 오류: 선을 하나 뺐을 때 어떻게 되는지, 사용자가 알아챌 수 있는지 봅니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/29_design` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 29_design.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/29_design.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/29_design/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/29_design/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 무엇을 고칠지 모르겠다 | 시험표에서 예상과 결과가 다른 줄 하나만 고르기 |
| 고쳤더니 다른 것이 안 된다 | 한 번에 한 곳만 바꾸고, 정상 조건부터 다시 시험하기 |

## 퀴즈

1. 한 번의 성공만으로 충분한가요?
2. 무엇을 공개해야 재현할 수 있나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

켜짐 300, 꺼짐 700의 자동 조명 상태를 예측하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/29_design.md)
- [30차시 활동지](../worksheets/session-30.md)
- [정답과 해설](../answers/29_design.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/29_design.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
