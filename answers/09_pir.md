## PIR 인체 움직임 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/09_pir.md)

### 퀴즈

1. **PIR 출력 HIGH이면 정확한 인원수를 알 수 있나요?**  
   아닙니다. 움직임에 따른 적외선 변화를 감지합니다.
2. **전원 직후 값으로 결론을 내려도 될까요?**  
   안정화 시간이 필요하므로 약 1분 기다린 뒤 시험합니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `0`처럼 출력된 한 줄의 열은 차례로 `state`이며, 뜻과 단위는 핀 상태 LOW=0 / HIGH=1입니다.

### 프로그래밍 문제

출력 HIGH일 때 내장 LED를 켜세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, state);
```

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/09_pir/analyze.py)가 `state` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 0.0, 최댓값 1.0
```
