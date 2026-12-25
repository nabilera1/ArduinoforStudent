## Python 데이터 기록 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/25_python.md)

### 퀴즈

1. **문자열을 숫자로 바꾸는 이유는 무엇인가요?**  
   문자열의 결합과 숫자 계산은 다르므로 float 변환으로 계산할 수 있게 합니다.
2. **NaN을 따로 검사하는 이유는 무엇인가요?**  
   NaN은 float 변환에 성공하지만 유효한 측정값이 아닙니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

### 프로그래밍 문제

유효한 raw 값의 평균을 계산하세요.

`summarize`에서 모은 `values`를 그대로 쓰면 됩니다. 오류값은 이미 걸러졌습니다.

```python
average = sum(values) / len(values)      # values 가 비어 있지 않을 때만
print(round(average, 2))
```

모의 데이터의 유효한 값은 512와 768이므로 평균은 640.0입니다. `ERROR`와 `nan`을 0으로 바꾸어 넣으면 320.0이 되어 결과가 절반으로 틀어집니다.

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/25_python/analyze.py)가 `raw` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 512.0, 최댓값 768.0
```
