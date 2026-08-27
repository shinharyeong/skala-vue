<script setup>
import { ref, reactive, computed, watch, watchEffect } from 'vue'

/* ------------------------------------------------------------------
 * Code Challenge - Composition API 종합 실습
 * (실습_vue_4.pdf 기준: Reactive State / Computed & Watchers)
 * ------------------------------------------------------------------ */

/* ============================================================
  1) Reactive State - ref() Example
============================================================= */
const count = ref(0)
const name = ref('홍길동')
const isActive = ref(true)
const items = ref(['사과', '배'])
const user = ref({ name: '이순신', age: 30 })

const increaseRef = () => {
  count.value++
}
const changeUserName = () => {
  user.value.name = '장보고'
}

/* ============================================================
  2) Reactive State - reactive() Example
============================================================= */
const userReactive = reactive({ name: '이순신', age: 30 })
const celebrateReactive = () => {
  userReactive.age++
}

const fruitItems = reactive(['사과', '바나나'])
const addItem = () => {
  fruitItems.push(`과일 ${fruitItems.length + 1}`)
}
const removeItem = (index) => {
  fruitItems.splice(index, 1)
}

/* ============================================================
  3) Computed & Watchers - computed() Example
============================================================= */
const computedCount = ref(0)
const dummy = ref(0) // computed와 무관한 변수

const getMethodResult = () => {
  console.log('❌ 일반 함수 실행됨!')
  return computedCount.value * 2
}

const doubleCount = computed(() => {
  console.log('✅ Computed 연산 실행됨!')
  return computedCount.value * 2
})

/* ============================================================
  4) Computed & Watchers - watch() Example
============================================================= */
const currentCity = ref('서울')
const logMessage = ref('아직 감시 시스템이 작동하지 않았습니다.')

watch(currentCity, (newValue, oldValue) => {
  logMessage.value = `🔔 감시자 발동! [${oldValue}]에서 [${newValue}]로 변경됨.`
  console.log(`📡 [서버 요청 완료] 기상청 서버에서 ${newValue}의 날씨 API를 다시 조회합니다...`)
})

/* ============================================================
  5) Computed & Watchers - watch() (Multi-Source Watch) Example
============================================================= */
const msCity = ref('서울')
const dateType = ref('오늘')
const apiStatus = ref('대기 중...')

watch([msCity, dateType], ([newCity, newDate], [oldCity, oldDate]) => {
  apiStatus.value = `[변경 감지] ${oldCity}(${oldDate}) ➡ ${newCity}(${newDate})`
  console.log(`🌐 [통합 API 호출] ${newCity}의 ${newDate} 날씨를 불러옵니다...`)
})

/* ============================================================
  6) Computed & Watchers - watch() (Deep Watch) Example
============================================================= */
const deepUser = ref({
  name: '홍길동',
  age: 20,
})
const logDeep = ref('아직 반응 없음')
const logTarget = ref('아직 반응 없음')

// 해결책 1: deep 옵션을 켜서 객체 하위 속성 전체 감시하기
watch(
  deepUser,
  (newVal) => {
    logDeep.value = `[deep 감지] 누군가 변경됨! 현재 이름: ${newVal.name}, 나이: ${newVal.age}`
  },
  { deep: true },
)

// 해결책 2: 화살표 함수로 특정 속성(age)만 콕 집어 감시하기 (이전 값 추적 가능!)
watch(
  () => deepUser.value.age,
  (newAge, oldAge) => {
    logTarget.value = `[타겟 감지] 나이가 ${oldAge}세 ➡ ${newAge}세로 변경됨!`
  },
)

/* ============================================================
  7) Computed & Watchers - watch() (reactive 반응형 데이터) Example
============================================================= */
const state = reactive({
  productName: '노트북',
  price: 1000,
})
const logAutoDeep = ref('대기 중...')
const logStateTarget = ref('대기 중...')

// 1) 변수명 그대로 감시 (자동 deep: true 작동, 이전 값 추적 불가)
watch(state, (newVal, oldVal) => {
  logAutoDeep.value = `[자동 deep] 가격 변동! 이전가격인척하는:${oldVal.price}원 ➡ 현재가격:${newVal.price}원`
})

// 2) 화살표 함수로 특정 속성만 감시 (이전 값 추적 가능!)
watch(
  () => state.price,
  (newPrice, oldPrice) => {
    logStateTarget.value = `[타겟 조준] 가격이 진짜 올랐음! 옛날값:${oldPrice}원 ➡ 바뀐값:${newPrice}원`
  },
)

/* ============================================================
  8) Computed & Watchers - watchEffect() Example
============================================================= */
const username = ref('홍길동')
const age = ref(20)
const effectLogMessage = ref('대기 중...')

watchEffect(() => {
  // Vue가 이 내부 코드를 읽고 'username'과 'age'를 자동으로 감시 리스트에 등록합니다.
  effectLogMessage.value = `[자동 감지] 이름: ${username.value} / 나이: ${age.value}세`
  console.log('👀 watchEffect가 내부 변수 변경을 감지하여 실행되었습니다.')
})
</script>

<template>
  <div class="challenge">
    <h1>Code Challenge - Composition API 종합 실습</h1>

    <!-- ============================================================
      1) Reactive State - ref() Example
    ============================================================= -->
    <section class="practice-section">
      <h2>1) 반응형 상태 ref() 기초</h2>
      <p>Ref 카운트: <strong>{{ count }}</strong></p>
      <p>이름: <input v-model="name" /> {{ name }}</p>
      <p>활성 상태: {{ isActive ? '활성' : '비활성' }}</p>
      <p>과일 목록: {{ items.join(', ') }}</p>
      <p>사용자 정보: 이름- {{ user.name }}, 나이- {{ user.age }}</p>
      <button @click="increaseRef">Ref 변수 증가</button>
      <button @click="isActive = !isActive">토글</button>
      <button @click="items.push('귤')">과일 추가</button>
      <button @click="changeUserName">사용자 이름 변경</button>
    </section>

    <!-- ============================================================
      2) Reactive State - reactive() Example
    ============================================================= -->
    <section class="practice-section">
      <h2>2) 반응형 상태 reactive() 특징 및 주의점</h2>

      <h3>객체(Object) reactive</h3>
      <p>이름: {{ userReactive.name }} / 나이: {{ userReactive.age }}세</p>
      <button @click="celebrateReactive">reactive 나이 한 살 추가</button>

      <h3>배열(Array) reactive</h3>
      <ul>
        <li v-for="(item, index) in fruitItems" :key="index">
          {{ item }}
          <button @click="removeItem(index)" style="margin-left: 8px; padding: 2px 6px">삭제</button>
        </li>
      </ul>
      <button @click="addItem">과일 항목 추가</button>
    </section>

    <!-- ============================================================
      3) Computed & Watchers - computed() Example
    ============================================================= -->
    <section class="practice-section">
      <h2>3) computed() 캐싱 동작 비교</h2>
      <p>count: {{ computedCount }} | dummy: {{ dummy }}</p>
      <button @click="computedCount++">count 증가 (의존성 변경)</button>
      <button @click="dummy++">dummy 증가 (무관한 변경)</button>
      <p>일반 함수 결과: {{ getMethodResult() }}</p>
      <p>Computed 결과: {{ doubleCount }}</p>
      <small style="color: gray">(버튼을 누른 후 콘솔창을 확인해 보세요: dummy는 computed 재연산 없음)</small>
    </section>

    <!-- ============================================================
      4) Computed & Watchers - watch() Example
    ============================================================= -->
    <section class="practice-section">
      <h2>4) 감시자 watch()의 원리와 실무 활용</h2>
      <h3>지역 선택 제어판</h3>
      <p>현재 선택된 도시: {{ currentCity }}</p>
      <button @click="currentCity = '서울'">서울 선택</button>
      <button @click="currentCity = '수원'">수원 선택</button>
      <button @click="currentCity = '부산'">부산 선택</button>
      <div class="monitor">
        <h3>파수꾼(watch) 모니터링 시스템</h3>
        <p>{{ logMessage }}</p>
      </div>
    </section>

    <!-- ============================================================
      5) Computed & Watchers - watch() (Multi-Source Watch) Example
    ============================================================= -->
    <section class="practice-section">
      <h2>5) 여러 개의 변수 동시 감시 (Multi-Source watch)</h2>
      <h3>날씨 조건 설정</h3>
      <label>도시: </label>
      <select v-model="msCity">
        <option value="서울">서울</option>
        <option value="수원">수원</option>
        <option value="부산">부산</option>
      </select>
      <label style="margin-left: 12px">날짜: </label>
      <label><input type="radio" value="오늘" v-model="dateType" /> 오늘</label>
      <label><input type="radio" value="내일" v-model="dateType" /> 내일</label>
      <label><input type="radio" value="주간예보" v-model="dateType" /> 주간예보</label>
      <div class="monitor">
        <h3>통합 모니터링 로그</h3>
        <p>현재 상태: {{ apiStatus }}</p>
      </div>
    </section>

    <!-- ============================================================
      6) Computed & Watchers - watch() (Deep Watch) Example
    ============================================================= -->
    <section class="practice-section">
      <h2>6) ref 객체 감시 (Deep Watch)</h2>
      <h3>회원 데이터 조작 panel</h3>
      <p>이름: {{ deepUser.name }} / 나이: {{ deepUser.age }}세</p>
      <button @click="deepUser.name = '이순신'">이름만 변경</button>
      <button @click="deepUser.age++">나이만 변경 (age++)</button>
      <div class="monitor">
        <p>1) deep: true 모니터 (전체 감시)</p>
        <p>{{ logDeep }}</p>
      </div>
      <div class="monitor target">
        <p>2) 화살표 함수 모니터 (나이만 타겟 감시)</p>
        <p>{{ logTarget }}</p>
      </div>
    </section>

    <!-- ============================================================
      7) Computed & Watchers - watch() (reactive 반응형 데이터) Example
    ============================================================= -->
    <section class="practice-section">
      <h2>7) reactive() 데이터 watch 감시 규칙</h2>
      <h3>상품 정보 관리 (reactive)</h3>
      <p>상품명: {{ state.productName }} / 가격: {{ state.price }}원</p>
      <button @click="state.price += 500">가격 500원 인상</button>
      <div class="monitor auto">
        <p>1) state 변수 통째로 감시 (deep 자동화)</p>
        <p>{{ logAutoDeep }}</p>
        <small>※ 주의: 이전 값과 현재 값이 똑같이 찍힌다.</small>
      </div>
      <div class="monitor target">
        <p>2) () =&gt; state.price 콕 집어 감시 (과거 추적)</p>
        <p>{{ logStateTarget }}</p>
        <small>※ 성공: 과거의 원본 가격이 정상 보존된다.</small>
      </div>
    </section>

    <!-- ============================================================
      8) Computed & Watchers - watchEffect() Example
    ============================================================= -->
    <section class="practice-section">
      <h2>8) 자동 감시자 watchEffect()</h2>
      <p>이름: {{ username }} / 나이: {{ age }}세</p>
      <button @click="username = '이순신'">이름을 '이순신'으로 변경</button>
      <button @click="age++">나이 한 살 추가 (age++)</button>
      <div class="monitor">
        <h3>watchEffect 자동 모니터링 시스템</h3>
        <p>{{ effectLogMessage }}</p>
        <small style="color: gray">※ 새로고침하자마자 버튼을 안 눌러도 로그가 이미 찍혀있는 특징을 주목하세요!</small>
      </div>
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
.monitor {
  margin-top: 12px;
  padding: 10px 14px;
  background-color: #f0faff;
  border-radius: 6px;
}
.monitor.target {
  background-color: #f3f0ff;
}
.monitor.auto {
  background-color: #fff3f0;
}
</style>
