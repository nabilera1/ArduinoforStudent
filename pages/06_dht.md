같은 교실에서도 창가와 복도 쪽의 온도가 다릅니다. 온도와 습도를 한꺼번에 알려 주는 DHT11로 자리마다 재어 봅니다.

**핵심 개념: 디지털 통신과 오류값.** 디지털 통신으로 온도와 상대습도를 읽습니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- DHT11 온습도 센서
- 10kΩ 저항(단품 센서일 때)

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![DHT11 온습도 핀 연결도](../assets/06_dht.png)

| 보드 | 부품 |
| --- | --- |
| 5V | DHT11 VCC |
| GND | DHT11 GND |
| D2 | DATA |
| 5V | 10kΩ → DATA (풀업) |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

DHT11은 전압의 크기로 값을 알려 주지 않습니다. 선 하나로 짧은 신호와 긴 신호를 차례로 보내고, 라이브러리가 그 길이를 재어 숫자로 풀어냅니다. 신호를 놓치면 라이브러리는 `NaN`(수가 아님)을 돌려줍니다. 이때 0을 저장하면 실제로 0°C였던 것처럼 보이므로 `ERROR`라고 따로 적습니다.

> **꼭 확인하세요.** 출력 열: 온도 °C, 상대습도 %. 4핀 단품은 앞면 기준 VCC/DATA/NC/GND인 제품이 많지만 데이터시트를 확인하세요. 3핀 모듈은 풀업이 내장될 수 있습니다.

## 코드

```cpp
/* DHT11 온습도
   라이브러리: DHT sensor library (Adafruit), Adafruit Unified Sensor */
#include <DHT.h>

const int DHT_PIN = 2;
DHT dht(DHT_PIN, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);                             // 센서가 새 값을 준비할 시간
  float h = dht.readHumidity();
  float t = dht.readTemperature();         // 섭씨

  if (isnan(t) || isnan(h)) {              // 읽기 실패
    Serial.println("ERROR");
    return;                                // 이번 loop 를 여기서 끝낸다
  }
  Serial.print(t, 2);
  Serial.print(',');
  Serial.println(h, 2);
}
```

[스케치 파일 06_dht.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/06_dht/06_dht.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `dht.readTemperature()` | 섭씨 온도를 읽습니다. 실패하면 NaN입니다 |
| `isnan(t) \|\| isnan(h)` | 둘 가운데 하나라도 실패했는지 확인합니다 |
| `return;` | 이번 loop를 여기서 끝내고 처음부터 다시 합니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **°C, 상대습도 %** 입니다.

```text
24.00,45.00
25.00,47.00
```

관찰 조건: 실내 위치 A, B, C

- 2초마다 온도와 습도가 쉼표로 이어져 나옵니다
- 자리를 옮기면 바로 바뀌지 않습니다. 1–2분 기다린 뒤 기록합니다
- DATA 선을 빼면 `ERROR`가 나옵니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/06_dht` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 06_dht.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/06_dht.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/06_dht/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/06_dht/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| ERROR만 나온다 | DATA가 D2인지, 단품 센서라면 10kΩ 풀업이 있는지 |
| 컴파일이 안 된다 | 라이브러리 관리자에서 DHT sensor library와 Adafruit Unified Sensor를 설치했는지 |

## 퀴즈

1. DHT11을 10ms마다 읽으면 더 정확할까요?
2. NaN을 0°C로 저장해도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

온도 출력의 소수 자릿수를 1자리로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/06_dht.md)
- [08차시 활동지](../worksheets/session-08.md)
- [정답과 해설](../answers/06_dht.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/06_dht.pptx)
- [참고 문서](https://learn.adafruit.com/dht?view=all)
