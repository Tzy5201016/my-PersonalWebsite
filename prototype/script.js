const cases = [
  {
    id: "agent-workbench",
    title: "企业知识库 Agent 工作台",
    category: ["ai", "platform"],
    summary: "为客服和销售团队设计可追溯的 AI 问答工作流，降低人工查资料成本。",
    result: "平均响应时长下降 42%",
    tags: ["RAG", "工作流", "可解释"],
    role: "负责需求拆解、原型评审、评测样本设计和上线复盘。",
    stats: [
      ["42%", "响应时长下降"],
      ["31%", "人工转接下降"],
      ["6 周", "MVP 上线周期"]
    ],
    detail: "项目从高频咨询场景切入，先沉淀问题分类和答案来源，再设计引用溯源、置信度提示和人工接管机制，让 AI 回答能被业务团队信任。"
  },
  {
    id: "creator-growth",
    title: "内容创作者增长助手",
    category: ["ai", "growth"],
    summary: "把选题、标题、脚本和发布复盘串成闭环，帮助创作者稳定产出。",
    result: "首月激活率提升 28%",
    tags: ["增长漏斗", "内容生成", "实验"],
    role: "负责核心流程、指标拆解、A/B 实验设计和反馈收集。",
    stats: [
      ["28%", "首月激活提升"],
      ["18%", "7 日留存提升"],
      ["4 轮", "快速实验"]
    ],
    detail: "通过任务清单和 AI 草稿降低首次创作门槛，再用发布后复盘提醒提升二次使用。关键不是让 AI 一次写完，而是让用户每一步都有可修改的中间结果。"
  },
  {
    id: "resume-lab",
    title: "智能简历诊断工具",
    category: ["ai"],
    summary: "面向求职者提供岗位匹配度诊断、经历改写建议和模拟面试问题。",
    result: "付费转化提升 3.6x",
    tags: ["求职", "诊断", "付费转化"],
    role: "负责用户访谈、付费路径、诊断报告结构和落地页原型。",
    stats: [
      ["3.6x", "付费转化提升"],
      ["11 个", "岗位模板"],
      ["72%", "报告完成率"]
    ],
    detail: "把原本泛泛的简历建议改成岗位维度诊断，报告先指出匹配差距，再给出可复制的改写示例，使用户更容易理解付费价值。"
  },
  {
    id: "ops-platform",
    title: "B 端运营活动配置平台",
    category: ["platform", "growth"],
    summary: "重构活动配置、审核和数据复盘流程，让运营不再依赖研发发版。",
    result: "活动上线效率提升 4.8x",
    tags: ["配置平台", "权限", "复盘"],
    role: "负责流程梳理、权限规则、异常状态和验收标准。",
    stats: [
      ["4.8x", "上线效率提升"],
      ["0", "重大配置事故"],
      ["9 个", "复用模板"]
    ],
    detail: "围绕活动创建、素材校验、预算限制和审批流设置关键防错机制，并把复盘数据前置到运营看板，减少低价值沟通。"
  }
];

const articles = [
  {
    title: "AI 产品不要只设计一次成功的回答",
    topic: "ai",
    date: "2026.05",
    summary: "真正影响体验的，是追问、修正、引用来源和失败兜底。"
  },
  {
    title: "从 PRD 到原型，如何让团队更快达成同一幅图",
    topic: "career",
    date: "2026.04",
    summary: "一份好原型不是漂亮截图，而是决策、风险和验收标准的共同载体。"
  },
  {
    title: "增长实验里最容易被忽略的空状态",
    topic: "ops",
    date: "2026.03",
    summary: "空状态是用户第一次遇到阻力的地方，也是解释价值的机会。"
  }
];

const caseGrid = document.querySelector("#caseGrid");
const caseEmpty = document.querySelector("#caseEmpty");
const articleList = document.querySelector("#articleList");
const toast = document.querySelector("#toast");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const aboutButton = document.querySelector(".nav-about");
const aboutBadge = document.querySelector("#aboutBadge");

let aboutBadgeOpen = false;
let badgeFrame = 0;
let badgeCloseTimer = 0;
const badgeTarget = { x: window.innerWidth * 0.58, y: 118 };
const badgePosition = { x: badgeTarget.x, y: badgeTarget.y };

function renderCases(filter = "all") {
  const visible = filter === "all" ? cases : cases.filter((item) => item.category.includes(filter));
  caseGrid.innerHTML = visible.map((item) => `
    <article class="case-card">
      <div class="case-visual" aria-hidden="true"></div>
      <div class="case-card-body">
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="tag-row">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="case-result">${item.result}</div>
        <button class="text-button case-detail" type="button" data-case="${item.id}">查看详情</button>
      </div>
    </article>
  `).join("");
  caseEmpty.hidden = visible.length > 0;
}

function renderArticles(topic = "all") {
  const visible = topic === "all" ? articles : articles.filter((item) => item.topic === topic);
  articleList.innerHTML = visible.map((item) => `
    <article class="article-card">
      <div class="article-meta">
        <span>${item.date}</span>
        <span>${topicLabel(item.topic)}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
    </article>
  `).join("");
}

function topicLabel(topic) {
  return {
    ai: "AI 产品",
    career: "职业成长",
    ops: "增长运营"
  }[topic] || "观点";
}

function openModal(id) {
  const modal = document.querySelector(`#${id}`);
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.querySelector(`#${id}`);
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showCaseDetail(id) {
  const item = cases.find((caseItem) => caseItem.id === id);
  if (!item) return;
  document.querySelector("#caseModalContent").innerHTML = `
    <span class="modal-kicker">Case Study</span>
    <h2 id="caseTitle">${item.title}</h2>
    <p>${item.detail}</p>
    <div class="modal-grid">
      ${item.stats.map(([value, label]) => `
        <div class="modal-stat">
          <strong>${value}</strong>
          <span>${label}</span>
        </div>
      `).join("")}
    </div>
    <h3>我的角色</h3>
    <p>${item.role}</p>
    <div class="tag-row">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    <button class="primary-button open-contact" type="button" data-source="案例详情">进一步沟通</button>
  `;
  openModal("caseModal");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setBadgeTarget(x, y) {
  const rect = aboutBadge.getBoundingClientRect();
  const halfWidth = Math.max(rect.width / 2, 130);
  const height = Math.max(rect.height, 390);
  badgeTarget.x = clamp(x, halfWidth + 12, window.innerWidth - halfWidth - 12);
  badgeTarget.y = clamp(y, 74, Math.max(96, window.innerHeight - height - 12));
}

function placeBadgeImmediately() {
  badgePosition.x = badgeTarget.x;
  badgePosition.y = badgeTarget.y;
  aboutBadge.style.setProperty("--badge-x", `${badgePosition.x}px`);
  aboutBadge.style.setProperty("--badge-y", `${badgePosition.y}px`);
}

function followBadge() {
  badgePosition.x += (badgeTarget.x - badgePosition.x) * 0.18;
  badgePosition.y += (badgeTarget.y - badgePosition.y) * 0.18;
  aboutBadge.style.setProperty("--badge-x", `${badgePosition.x}px`);
  aboutBadge.style.setProperty("--badge-y", `${badgePosition.y}px`);
  if (aboutBadgeOpen) {
    badgeFrame = window.requestAnimationFrame(followBadge);
  }
}

function openAboutBadge(event) {
  window.clearTimeout(badgeCloseTimer);
  const buttonRect = aboutButton.getBoundingClientRect();
  const hasPointer = event?.clientX > 0 || event?.clientY > 0;
  const startX = hasPointer ? event.clientX : buttonRect.left + buttonRect.width / 2;
  const startY = hasPointer ? event.clientY + 34 : buttonRect.bottom + 18;
  setBadgeTarget(startX, startY);
  placeBadgeImmediately();
  aboutBadgeOpen = true;
  aboutButton.classList.add("is-active");
  aboutButton.setAttribute("aria-expanded", "true");
  aboutBadge.setAttribute("aria-hidden", "false");
  aboutBadge.classList.remove("is-closing");
  aboutBadge.classList.add("is-visible");
  window.cancelAnimationFrame(badgeFrame);
  badgeFrame = window.requestAnimationFrame(followBadge);
}

function closeAboutBadge() {
  aboutBadgeOpen = false;
  aboutButton.classList.remove("is-active");
  aboutButton.setAttribute("aria-expanded", "false");
  aboutBadge.setAttribute("aria-hidden", "true");
  aboutBadge.classList.add("is-closing");
  window.cancelAnimationFrame(badgeFrame);
  badgeCloseTimer = window.setTimeout(() => {
    aboutBadge.classList.remove("is-visible", "is-closing");
  }, 300);
}

function toggleAboutBadge(event) {
  if (aboutBadgeOpen) {
    closeAboutBadge();
  } else {
    openAboutBadge(event);
  }
}

document.addEventListener("click", (event) => {
  const aboutToggle = event.target.closest(".nav-about");
  if (aboutToggle) {
    toggleAboutBadge(event);
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  const filter = event.target.closest(".filter-chip");
  if (filter) {
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
    filter.classList.add("active");
    renderCases(filter.dataset.filter);
  }

  const tab = event.target.closest(".tab");
  if (tab) {
    document.querySelectorAll(".tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderArticles(tab.dataset.topic);
  }

  const detailButton = event.target.closest(".case-detail");
  if (detailButton) {
    showCaseDetail(detailButton.dataset.case);
  }

  const contactButton = event.target.closest(".open-contact");
  if (contactButton) {
    if (document.querySelector("#caseModal").classList.contains("show")) {
      closeModal("caseModal");
    }
    openModal("contactModal");
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) {
    closeModal(closeButton.dataset.close);
  }

  if (event.target.classList.contains("modal-backdrop")) {
    closeModal(event.target.id);
  }
});

document.addEventListener("mousemove", (event) => {
  if (!aboutBadgeOpen) return;
  setBadgeTarget(event.clientX, event.clientY + 28);
});

window.addEventListener("resize", () => {
  if (!aboutBadgeOpen) return;
  setBadgeTarget(badgeTarget.x, badgeTarget.y);
  placeBadgeImmediately();
});

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const errors = {
    name: data.get("name").trim() ? "" : "请填写你的称呼",
    contact: data.get("contact").trim() ? "" : "请留下可联系你的方式",
    purpose: data.get("purpose") ? "" : "请选择联系目的",
    message: data.get("message").length <= 300 ? "" : "内容过长，请精简后提交"
  };

  form.querySelectorAll(".field-error").forEach((node) => {
    node.textContent = errors[node.closest("label").querySelector("[name]").name] || "";
  });

  const firstError = Object.entries(errors).find(([, message]) => message);
  if (firstError) {
    form.querySelector(`[name="${firstError[0]}"]`).focus();
    showToast("请完善必填信息");
    return;
  }

  const submit = form.querySelector("button[type='submit']");
  submit.disabled = true;
  submit.textContent = "发送中";
  window.setTimeout(() => {
    submit.disabled = false;
    submit.textContent = "发送信息";
    form.reset();
    closeModal("contactModal");
    showToast("已收到你的信息，我会在 24 小时内回复");
  }, 700);
});

renderCases();
renderArticles();
