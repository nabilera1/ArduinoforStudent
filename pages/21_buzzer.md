전자레인지의 "삐", 횡단보도의 소리 안내. 얇은 판을 1초에 몇 번 떨게 하느냐에 따라 음높이가 달라집니다.

**핵심 개념: 주파수와 지속 시간.** 주파수를 바꾸어 소리를 만듭니다.

## 준비물

- UNO R3
- 점퍼선
- 작은 수동 피에조 부저

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![수동 피에조 부저 핀 연결도](../assets/21_buzzer.png)

| 보드 | 부품 |
| --- | --- |
| D8 | 저전류 피에조 + |
| GND | 피에조 − |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

`tone(8, 440, 100)`은 8번 핀을 1초에 440번의 빠르기로 켜고 끄기를 100ms 동안 하라는 명령입니다. 440Hz는 악기를 맞출 때 쓰는 "라"입니다. 두 배인 880Hz는 한 옥타브 위의 "라"입니다. 이 장에서 출력하는 440은 센서로 잰 값이 아니라 우리가 내린 **명령값**입니다.

> **꼭 확인하세요.** 작은 수동 피에조 소자 기준. 전류가 큰 부저나 스피커는 트랜지스터 구동이 필요합니다. 능동 부저는 음높이 제어가 다릅니다.

## 코드

```cpp
/* 수동 피에조 부저
   440Hz 소리를 짧게 되풀이합니다. 출력하는 수는 측정값이 아니라 명령값입니다. */
const int BUZZER_PIN = 8;
const int FREQUENCY = 440;                // Hz

void setup() {
  Serial.begin(9600);
}

void loop() {
  tone(BUZZER_PIN, FREQUENCY, 100);       // 100ms 동안 울림
  Serial.println(FREQUENCY);
  delay(500);
}
```

[스케치 파일 21_buzzer.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/21_buzzer/21_buzzer.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `tone(BUZZER_PIN, FREQUENCY, 100)` | 440Hz로 100ms 동안 소리를 냅니다. 기다리지 않고 바로 다음 줄로 갑니다 |
| `delay(500)` | 다음 소리까지 쉽니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **Hz 명령값** 입니다.

```text
440
660
```

관찰 조건: 440, 660, 880Hz

- 440Hz의 소리를 듣습니다
- 660Hz로 바꾸면 더 높은 소리가 납니다
- 880Hz는 440Hz와 닮았지만 한 옥타브 높습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/21_buzzer` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 21_buzzer.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/21_buzzer.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/21_buzzer/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/21_buzzer/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 소리가 나지 않는다 | 수동 부저인지. +와 −, D8을 확인하기 |
| 주파수를 바꿔도 소리가 같다 | 스스로 소리를 내는 능동 부저인지 |

## 퀴즈

1. 주파수가 커지면 무엇이 변하나요?
2. 능동 부저도 같은 방식으로 음계를 낼까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

음을 660Hz로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/21_buzzer.md)
- [23차시 활동지](../worksheets/session-23.md)
- [정답과 해설](../answers/21_buzzer.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/21_buzzer.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
