2장의 조도 센서와 1장의 LED를 합쳐 어두우면 켜지는 조명을 만듭니다. 간단해 보이지만 해 질 녘에는 깜빡거립니다. 왜 그럴까요?

**핵심 개념: 히스테리시스.** 켜짐 기준과 꺼짐 기준을 다르게 설정합니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 조도 센서(LDR)
- 10kΩ 저항 1개
- LED 1개
- 330Ω 저항 1개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![작은 자동 조명 프로젝트 핀 연결도](../assets/26_project.png)

| 보드 | 부품 |
| --- | --- |
| 5V | LDR 한쪽 |
| GND | 10kΩ 저항 반대쪽 |
| A0 | LDR + 10kΩ 접점 |
| D9 | 330Ω → LED 양극 |
| GND | LED 음극 |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

기준이 500 하나뿐이면 값이 499와 501 사이를 오갈 때마다 LED가 켜졌다 꺼집니다. 그래서 켜는 기준(400)과 끄는 기준(600)을 떨어뜨려 놓습니다. 그 사이에서는 아무것도 바꾸지 않고 **지금 상태를 유지**합니다. 이런 방법을 히스테리시스라고 하며 에어컨과 냉장고도 같은 방법으로 켜지고 꺼집니다.

## 코드

```cpp
/* 작은 자동 조명
   켜는 기준과 끄는 기준을 다르게 두어 깜빡임을 막습니다. */
const int SENSOR_PIN = A0;
const int LED_PIN = 9;
const int ON_BELOW = 400;    // 이 값보다 어두우면 켠다
const int OFF_ABOVE = 600;   // 이 값보다 밝으면 끈다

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

[스케치 파일 26_project.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/26_project/26_project.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `bool lampOn = false;` | 지금 켜져 있는지를 loop 바깥에 기억합니다 |
| `!lampOn && raw < ON_BELOW` | 꺼져 있고, 충분히 어두울 때만 켭니다 |
| `lampOn && raw > OFF_ABOVE` | 켜져 있고, 충분히 밝을 때만 끕니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값, 켜짐 1 / 꺼짐 0** 입니다.

```text
350,1
650,0
```

관찰 조건: 정상, 경계, 오류

- 정상: 손으로 가려 400보다 작아지면 켜집니다
- 경계: 켜진 채로 500이 되어도 켜져 있고, 꺼진 채로 500이 되어도 꺼져 있습니다
- 오류: LDR 선이 빠지면 값이 한쪽으로 치우쳐 계속 켜지거나 꺼집니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/26_project` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 26_project.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/26_project.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/26_project/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/26_project/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 켠 LED의 빛 때문에 다시 꺼진다 | LED와 LDR을 떨어뜨리거나 사이를 가리기 |
| 항상 꺼져 있다 | 가렸을 때의 값이 400보다 작아지는지 먼저 확인하기 |

## 퀴즈

1. 켜짐·꺼짐 임계값을 다르게 두는 이유는 무엇인가요?
2. LED가 켜져 있고 raw가 500이면 어떻게 되나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

켜짐 300, 꺼짐 700에서 상태 변화를 예측하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/26_project.md)
- [27차시 활동지](../worksheets/session-27.md)
- [정답과 해설](../answers/26_project.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/26_project.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
