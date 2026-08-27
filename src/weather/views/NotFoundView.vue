<template>
  <div class="not-found">
    <p class="not-found__icon">☀️❓</p>
    <h2>페이지를 찾을 수 없습니다.</h2>
    <p class="not-found__desc">요청하신 주소가 존재하지 않거나, 아직 개발되지 않았습니다.</p>
    <RouterLink to="/" class="not-found__home-btn">날씨 메인으로 이동</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  max-width: 420px;
  margin: 80px auto 0;
  padding: 20px;
  text-align: center;
}

.not-found__icon {
  font-size: 40px;
  margin: 0 0 8px;
}

.not-found h2 {
  color: var(--toss-text);
}

.not-found__desc {
  color: var(--toss-text-secondary);
  margin-bottom: 20px;
}

.not-found__home-btn {
  display: inline-block;
  padding: 12px 22px;
  border-radius: var(--toss-radius-pill);
  background-color: var(--toss-blue);
  color: white;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
  transition: background-color 0.15s ease;
}

.not-found__home-btn:hover {
  background-color: var(--toss-blue-strong);
}
</style>
