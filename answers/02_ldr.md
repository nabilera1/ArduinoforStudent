## 조도 센서 LDR 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/02_ldr.md)

### 퀴즈

1. **빛이 강해지면 이 회로의 A0 값은 어떻게 되나요?**  
   LDR 저항이 작아져 분압점 전압과 ADC 값이 커집니다.
2. **ADC 숫자를 lux라고 불러도 될까요?**  
   안 됩니다. 조도 단위로 변환하려면 센서 특성과 보정이 필요합니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `230`처럼 출력된 한 줄의 열은 차례로 `raw`이며, 뜻과 단위는 ADC 원시값(0–1023)입니다.

### 프로그래밍 문제

원시값과 명목 전압을 쉼표로 출력하세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  float voltage = raw * 5.0 / 1024.0;   // 5V 기준의 명목 전압
  Serial.print(raw);
  Serial.print(',');
  Serial.println(voltage, 2);
```

출력 열이 두 개가 되었으므로 Python 기록기의 `COLUMNS`도 `["raw", "voltage"]`로 바꿔야 합니다.

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/02_ldr/analyze.py)가 `raw` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 230.0, 최댓값 780.0
```
