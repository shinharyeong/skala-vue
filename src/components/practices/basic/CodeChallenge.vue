<script setup>
import { ref } from 'vue'

/* ------------------------------------------------------------------
 * Code Challenge - Vue Directive 종합 실습 (완성본)
 * (Vue 실습1.pdf, p.93 "Code Challenge" 목록 기준)
 * ------------------------------------------------------------------ */

/* 1) v-html / v-html XSS / v-text --------------------------------- */
const rawHtmlData = '이 글자는 <span style="color: red; font-weight: bold;">빨간색 굵은 글자</span>이다.'

const inputValue = ref('')
const message = ref('')

function showMessage() {
  message.value = inputValue.value
}

const textContent = '안녕하세요! <strong>Skala-Vue</strong> 강의입니다.'

/* 2) v-bind (Basic / Class Binding / Style Binding / Shorthand) --- */
const dynamicUrl = 'https://www.naver.com'
const src = 'https://vuejs.org/images/logo.png'

const isButtonDisabled = ref(true)

const isWarning = ref(false)
const themeClass = ref('bg-dark')

const textColor = ref('purple')
const boxWidth = ref(150)
const baseBoxStyle = ref({
  backgroundColor: '#42b883',
  height: '80px',
  transition: 'all 0.3s ease',
})

/* 3) v-if / v-else-if / v-else / v-show --------------------------- */
const isLogged = ref(false)
const score = ref(85)

const isVisible = ref(true)

/* 4) v-for ---------------------------------------------------------*/
const fruits = ref(['사과', '바나나', '딸기'])
const user = ref({
  name: '홍길동',
  age: 25,
  role: '개발자',
})
const items = ref([
  { id: 'prod_101', name: '아이폰' },
  { id: 'prod_102', name: '갤럭시' },
])

/* 5) v-pre / v-cloak / v-once / v-memo ----------------------------- */
const message2 = ref('안녕하세요!')

const count = ref(1)

const name = ref('홍길동')
const age = ref(20)
</script>

<template>
  <div class="challenge">
    <h1>Code Challenge - Vue Directive 종합 실습</h1>

    <!-- ============================================================
      1) v-html / v-html XSS / v-text
    ============================================================= -->
    <section class="practice-section">
      <h2>1) v-html / v-text</h2>

      <h3>일반 보간법 {{}} 사용 결과</h3>
      <p>{{ rawHtmlData }}</p>

      <h3>v-html 디렉티브 사용 결과</h3>
      <p v-html="rawHtmlData"></p>

      <h3>v-html XSS 실습</h3>
      <input v-model="inputValue" placeholder="내용을 입력하세요 (예: <img src=x onerror=alert(1)>)" />
      <button @click="showMessage">확인</button>
      <div v-html="message"></div>

      <h3>v-text 디렉티브 결과</h3>
      <p v-text="textContent"></p>
    </section>

    <!-- ============================================================
      2) v-bind (Basic / Class Binding / Style Binding / Shorthand)
    ============================================================= -->
    <section class="practice-section">
      <h2>2) v-bind</h2>

      <h3>동적 링크 연결</h3>
      <a :href="dynamicUrl" target="_blank">여기를 클릭하면 네이버로 이동합니다</a>
      <br />

      <h3>same-name shorthand (:src)</h3>
      <img :src alt="Vue 로고" style="width: 60px" />
      <br />

      <h3>버튼 비활성화 제어</h3>
      <p>현재 버튼 사용 불가능 상태: {{ isButtonDisabled }}</p>
      <button :disabled="isButtonDisabled">동의해야 클릭할 수 있는 버튼</button>
      <button @click="isButtonDisabled = !isButtonDisabled">잠금 해제/토글</button>
      <br />

      <h3>클래스 바인딩 (객체 형식)</h3>
      <p :class="{ 'text-danger': isWarning }">현재 경고 상태: {{ isWarning }}</p>
      <button @click="isWarning = !isWarning">경고 상태 토글</button>

      <h3>클래스 바인딩 (배열 형식)</h3>
      <div :class="[themeClass, isWarning ? 'border-red' : 'border-gray']">
        다중 클래스가 조립된 박스 구역입니다.
      </div>

      <h3>스타일 바인딩 (객체 형식)</h3>
      <p :style="{ color: textColor, fontWeight: 'bold' }">이 글자의 색상은 실시간으로 바뀝니다.</p>
      <button @click="textColor = textColor === 'purple' ? 'blue' : 'purple'">글자 색상 토글</button>

      <h3>스타일 바인딩 (배열 형식)</h3>
      <label>박스 가로 크기(px): </label>
      <input type="number" v-model="boxWidth" step="50" />
      <div :style="[baseBoxStyle, { width: boxWidth + 'px' }]">
        <p style="color: white; padding: 10px; text-align: center">가로 크기: {{ boxWidth }}px 박스</p>
      </div>
    </section>

    <!-- ============================================================
      3) v-if / v-else-if / v-else / v-show
    ============================================================= -->
    <section class="practice-section">
      <h2>3) v-if / v-else-if / v-else / v-show</h2>

      <h3>로그인 상태 스위치</h3>
      <p v-if="isLogged">환영합니다! 회원 전용 화면입니다.</p>
      <p v-else>로그인이 필요합니다. 먼저 로그인해 주세요.</p>
      <button @click="isLogged = !isLogged">{{ isLogged ? '로그아웃 하기' : '로그인 하기' }}</button>

      <h3>성적별 학점 등급 (다중 조건문)</h3>
      <label>현재 점수 입력: </label>
      <input type="number" v-model="score" min="0" max="100" step="5" />
      <div v-if="score >= 90" style="color: green; font-weight: bold">합격 등급: A 학점</div>
      <div v-else-if="score >= 80" style="color: blue">합격 등급: B 학점</div>
      <div v-else-if="score >= 70" style="color: orange">합격 등급: C 학점</div>
      <div v-else style="color: red; font-weight: bold">합격 등급: F 학점</div>

      <h3>v-show 토글</h3>
      <button @click="isVisible = !isVisible">화면 토글하기</button>
      <div v-show="isVisible" class="box">
        <p>v-show 상자</p>
        <p>조건이 false가 되면 CSS display: none이 붙습니다.</p>
      </div>
    </section>

    <!-- ============================================================
      4) v-for
    ============================================================= -->
    <section class="practice-section">
      <h2>4) v-for</h2>

      <h3>배열 렌더링</h3>
      <ul>
        <li v-for="(fruit, index) in fruits" :key="index">{{ index + 1 }}번 과일: {{ fruit }}</li>
      </ul>

      <h3>객체 렌더링</h3>
      <ul>
        <li v-for="(value, key, index) in user" :key="key">[{{ index }}] {{ key }} : {{ value }}</li>
      </ul>

      <h3>배열 내 객체 렌더링</h3>
      <ul>
        <li v-for="(item, index) in items" :key="item.id">[{{ index }}] {{ item.name }}</li>
      </ul>
    </section>

    <!-- ============================================================
      5) v-pre / v-cloak / v-once / v-memo
    ============================================================= -->
    <section class="practice-section" v-cloak>
      <h2>5) v-pre / v-cloak / v-once / v-memo</h2>

      <h3>v-pre</h3>
      <p>일반 출력: {{ message2 }}</p>
      <p v-pre>v-pre 출력: {{ message2 }}</p>

      <h3>v-cloak</h3>
      <p>이 section 태그 전체는 v-cloak이 적용되어, 렌더링 완료 전까지 CSS로 숨겨집니다.</p>

      <h3>v-once</h3>
      <p>일반 변수 (실시간): {{ count }}</p>
      <p v-once>v-once 변수 (최초 고정): {{ count }}</p>
      <button @click="count++">숫자 증가 버튼</button>

      <h3>v-memo</h3>
      <div v-memo="[name]" style="padding: 16px; border: 1px solid #42b883; margin-top: 8px">
        <p>v-memo 적용 영역 (기준: name)</p>
        <p>이름: {{ name }}</p>
        <p>나이: {{ age }} (name이 바뀌어야 얘도 갱신됨)</p>
      </div>
      <button @click="name = name === '홍길동' ? '이순신' : '홍길동'">1. 이름 변경</button>
      <button @click="age++">2. 나이 한 살 추가 (age++)</button>
    </section>
  </div>
</template>

<style scoped>
.challenge {
  padding: 20px;
}
.practice-section {
  margin-bottom: 24px;
  padding: 16px;
  border: 1px dashed #ccc;
  border-radius: 6px;
}
.box {
  padding: 10px;
  margin-top: 5px;
  color: white;
  border-radius: 5px;
  background-color: #3498db;
}
.text-danger {
  color: red;
  font-weight: bold;
}
.bg-dark {
  background-color: #333;
  color: white;
  padding: 15px;
}
.border-red {
  border: 3px solid red;
}
.border-gray {
  border: 3px solid #ccc;
}

[v-cloak] {
  display: none !important;
}
</style>
