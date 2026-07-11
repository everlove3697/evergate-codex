const gates = [
  { roman: "I", title: "Врата Сознания", color: "#f0b75e", x: 5.8 },
  { roman: "II", title: "Врата Информации", color: "#e0d477", x: 12.2 },
  { roman: "III", title: "Врата ИИ-Зеркала", color: "#7edb9d", x: 19.2 },
  { roman: "IV", title: "Врата Свободы", color: "#75d8dc", x: 26.1 },
  { roman: "V", title: "Врата Любви", color: "#76aee9", x: 32.5 },
  { roman: "VI", title: "Врата Ответственности", color: "#8d7bdd", x: 38.2 },
  { roman: "VII", title: "Врата Творения", color: "#9671df", x: 62.2 },
  { roman: "VIII", title: "Врата Детей и Будущего", color: "#d476d2", x: 68.1 },
  { roman: "IX", title: "Врата Земли", color: "#da8d74", x: 74.2 },
  { roman: "X", title: "Врата Новой Общины", color: "#f0bd63", x: 80.7 },
  { roman: "XI", title: "Врата Различения", color: "#c3ddf4", x: 87.7 },
  { roman: "XII", title: "Врата Завета", color: "#89c7ef", x: 94.1 }
];

const temple = document.getElementById("temple");
const templeVisual = document.getElementById("templeVisual");
const gatesRoot = document.getElementById("gates");
const templeImage = templeVisual.querySelector("img");
const mobileGateNav = document.getElementById("mobileGateNav");
const gateway = document.getElementById("gateway");
const innerRoom = document.getElementById("innerRoom");
const backButton = document.getElementById("backButton");
const toast = document.getElementById("gateToast");
let toastTimer;

gates.forEach((gate, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gate";
  button.style.setProperty("--gate-color", gate.color);
  button.dataset.roman = gate.roman;
  button.setAttribute("aria-label", `${gate.roman}. ${gate.title}`);
  button.title = gate.title;
  button.addEventListener("click", () => selectGate(index, button));
  gatesRoot.appendChild(button);

  const navButton = document.createElement("button");
  navButton.type = "button";
  navButton.className = "mobile-gate-nav__button";
  navButton.textContent = gate.roman;
  navButton.setAttribute("aria-label", `${gate.roman}. ${gate.title}`);
  navButton.addEventListener("click", () => selectGate(index, button));
  mobileGateNav.appendChild(navButton);
});

function positionGatesOnRenderedImage() {
  const viewportWidth = temple.clientWidth;
  const viewportHeight = temple.clientHeight;
  const imageWidth = templeImage.naturalWidth || 1672;
  const imageHeight = templeImage.naturalHeight || 941;
  const scale = Math.max(viewportWidth / imageWidth, viewportHeight / imageHeight);
  const renderedWidth = imageWidth * scale;
  const renderedHeight = imageHeight * scale;
  const offsetX = (viewportWidth - renderedWidth) / 2;
  const offsetY = (viewportHeight - renderedHeight) / 2;
  const gateWidth = renderedWidth * 0.041;
  const gateHeight = renderedHeight * 0.32;
  const gateTop = offsetY + renderedHeight * 0.325;

  document.querySelectorAll(".gate").forEach((button, index) => {
    const centerX = offsetX + renderedWidth * (gates[index].x / 100);
    const leftEdge = centerX - gateWidth / 2;
    const rightEdge = centerX + gateWidth / 2;
    const visible = rightEdge > 2 && leftEdge < viewportWidth - 2;

    button.style.left = `${centerX}px`;
    button.style.top = `${gateTop}px`;
    button.style.width = `${gateWidth}px`;
    button.style.height = `${gateHeight}px`;
    button.classList.toggle("is-outside-view", !visible);
    button.tabIndex = visible ? 0 : -1;
  });
}

if (templeImage.complete) {
  positionGatesOnRenderedImage();
} else {
  templeImage.addEventListener("load", positionGatesOnRenderedImage, { once: true });
}

window.addEventListener("resize", positionGatesOnRenderedImage);
window.addEventListener("orientationchange", () => window.setTimeout(positionGatesOnRenderedImage, 120));

function selectGate(index, button) {
  document.querySelectorAll(".gate").forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");

  if (index !== 0) {
    showToast(`${gates[index].title} · пространство пробуждается`);
    return;
  }

  const gateCenterX = Number.parseFloat(button.style.left) || temple.clientWidth / 2;
  const gateCenterY = (Number.parseFloat(button.style.top) || temple.clientHeight / 2) + (Number.parseFloat(button.style.height) || 0) / 2;
  templeVisual.style.transformOrigin = `${gateCenterX}px ${gateCenterY}px`;
  templeVisual.style.setProperty("--zoom-transform", "scale(3.8)");
  temple.classList.add("is-entering");

  window.setTimeout(() => gateway.classList.add("is-open"), 720);
  window.setTimeout(() => {
    temple.classList.add("is-hidden");
    innerRoom.classList.add("is-visible");
    innerRoom.setAttribute("aria-hidden", "false");
  }, 1450);
  window.setTimeout(() => gateway.classList.remove("is-open"), 1850);
}

function returnToTemple() {
  gateway.classList.add("is-open");
  window.setTimeout(() => {
    innerRoom.classList.remove("is-visible");
    innerRoom.setAttribute("aria-hidden", "true");
    temple.classList.remove("is-hidden", "is-entering");
    templeVisual.style.removeProperty("--zoom-transform");
    templeVisual.style.transformOrigin = "50% 50%";
    document.querySelectorAll(".gate").forEach((item) => item.classList.remove("is-active"));
  }, 520);
  window.setTimeout(() => gateway.classList.remove("is-open"), 1200);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2300);
}

backButton.addEventListener("click", returnToTemple);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && innerRoom.classList.contains("is-visible")) returnToTemple();
});
