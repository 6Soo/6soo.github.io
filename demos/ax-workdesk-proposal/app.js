"use strict";

const SLIDES = [
  "01 / 표지 — ForwardThon 2026 · 용인공원 AX 전략 (용용이)",
  "02 / 기업 문제 — 같은 질문에 다른 답, 정해지지 않은 기준 (행사용 가상 자료)",
  "03 / 원인 — 문제는 사람이 아니라 기준이 놓인 자리",
  "04 / 설계 원칙 — IT가 낯선 상담원도 화면만 보고 씁니다",
  "05 / 니즈 1 — 회사 지식: 근거와 함께 답하고, 없으면 미룹니다",
  "06 / 니즈 1 — 용용이 상담: 답보다 근거를 먼저 보여 줍니다",
  "07 / 니즈 1 — 자세한 답변: 조건이 빠지면 먼저 묻습니다",
  "08 / 니즈 1 — 눈으로 보여주기: 판단 과정을 한 장의 흐름으로",
  "09 / 니즈 2 — 업무 방식: AI·사람 확인·사람만 할 일을 나눕니다",
  "10 / 니즈 2 — 정산: 보고를 준비해 두고 확인을 기다립니다",
  "11 / 니즈 2 — 업무 지도 한 장: 정산 예시",
  "12 / 운영 원칙 — 믿을 수 있게 만드는 다섯 가지 규칙",
  "13 / 도입 순서 — 작게 시작해서 넓힙니다",
  "14 / 성과 지표 — 무엇이 좋아졌는지 이렇게 잽니다",
  "15 / 한계 — 아직 할 수 없는 것도 분명히 말씀드립니다",
  "16 / 정리 — 자신 있게 답하는 상담 (외부 링크 가림판)"
];

const slideImg = document.getElementById("slideImg");
const slideCaption = document.getElementById("slideCaption");
const slideCounter = document.getElementById("slideCounter");
const prevBtn = document.getElementById("prevSlideBtn");
const nextBtn = document.getElementById("nextSlideBtn");
const zoomBtn = document.getElementById("toggleZoomBtn");
const tabsHost = document.getElementById("slideTabs");
const viewerPanel = document.getElementById("viewer");

let index = 0;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function renderSlide(nextIndex) {
  index = (nextIndex + SLIDES.length) % SLIDES.length;
  const num = index + 1;
  slideImg.src = `./slides/slide-${pad2(num)}.png`;
  slideImg.alt = `ForwardThon 2026 마스킹판 발표 자료 ${num}쪽`;
  slideCaption.textContent = SLIDES[index];
  slideCounter.textContent = `${num} / ${SLIDES.length}`;

  for (const btn of tabsHost.children) {
    btn.setAttribute("aria-pressed", String(Number(btn.dataset.index) === index));
  }
}

for (let i = 0; i < SLIDES.length; i += 1) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tab-btn";
  b.textContent = String(i + 1);
  b.dataset.index = String(i);
  b.setAttribute("aria-label", `${i + 1}쪽 보기`);
  b.setAttribute("aria-pressed", String(i === 0));
  b.addEventListener("click", () => renderSlide(i));
  tabsHost.append(b);
}

prevBtn.addEventListener("click", () => renderSlide(index - 1));
nextBtn.addEventListener("click", () => renderSlide(index + 1));

zoomBtn.addEventListener("click", () => {
  const zoomed = viewerPanel.classList.toggle("is-zoomed");
  zoomBtn.setAttribute("aria-pressed", String(zoomed));
  zoomBtn.textContent = zoomed ? "기본 크기" : "크게 보기";
});

document.addEventListener("keydown", (event) => {
  const tag = event.target?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (event.key === "ArrowLeft") {
    renderSlide(index - 1);
  } else if (event.key === "ArrowRight") {
    renderSlide(index + 1);
  }
});

renderSlide(0);
