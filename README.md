# 중고등학생을 위한 아두이노 입문

![아두이노 실습 표지](assets/cover-landscape.png)

**[학습 사이트 열기](https://nabilera1.github.io/ArduinoforStudent/)** · [위키독스에서 보기](https://wikidocs.net/book/22092)

센서를 연결하고, 프로그램으로 읽고, Python으로 기록하며 배우는 중고등학생과 정보교사를 위한 실습 교재입니다. Arduino UNO R3를 기준으로 합니다.

## 자료 찾기

- [책 목차](TOC.md)
- [첫 수업](pages/00_start.md)
- [30차시 운영안](teacher/course-plan.md)
- [부품 목록과 모둠 준비표](teacher/parts-list.md)
- [정보교사 연수안](teacher/workshop.md)
- [평가 루브릭](teacher/rubric.md)
- [GitHub·위키독스 게시 안내](teacher/publishing.md)
- [검토 범위와 확인할 사항](teacher/review-status.md)

## 구성

기초 1장, 센서·출력 실습 24장, Python 기록 1장, 실생활 프로젝트 4장으로 구성했습니다. 각 장에는 이미지, 핵심 설명, 코드, 퀴즈, 프로그래밍 문제, 활동지, 정답과 PPT 링크가 있습니다. 30차시로 운영하며 센서별 수업 뒤 실생활 문제해결 프로젝트를 진행합니다.

## 실행

Arduino IDE에서 code 안의 해당 이름 폴더와 .ino 파일을 열어 업로드합니다. PC Python은 `py -m pip install -r requirements.txt` 실행 후 해당 read_sensor.py를 `--port COM3` 옵션과 함께 실행합니다. COM3은 실제 포트로 바꿉니다.

실제 부품이 없으면 [학습 사이트](https://nabilera1.github.io/ArduinoforStudent/)의 모의 실험에서 CSV를 내려받아 같은 분석을 할 수 있습니다.

## 폴더

| 폴더·파일 | 내용 |
| --- | --- |
| `pages/`, `TOC.md` | 본문 30장과 목차(위키독스가 읽는 원고) |
| `code/` | 장별 Arduino 스케치와 Python 기록기·분석기 |
| `samples/` | 장별 모의 CSV |
| `answers/` | 퀴즈와 프로그래밍 문제의 정답과 해설 |
| `worksheets/`, `teacher/`, `slides/` | 활동지, 교사 자료, PPT |
| `assets/` | 표지와 핀 연결도 |
| `index.html`, `site/` | 학습 사이트. 원고(md)를 그대로 읽어 보여 줍니다 |
| `.nojekyll` | 깃허브 페이지 설정 파일. 지우지 않습니다 |

원고를 고친 뒤에는 `py tools/validate.py`로 링크와 Python 코드를 확인합니다.

## 저자 연락처

김동균(nabilera1@naver.com)  
웹사이트 : [teacher.wikidocs.net](https://teacher.wikidocs.net/)  
블로그 : [blog.naver.com/nabilera1](https://blog.naver.com/nabilera1)
