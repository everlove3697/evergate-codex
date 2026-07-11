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
const gateFocus = document.getElementById("gateFocus");
const gateFocusNumber = document.getElementById("gateFocusNumber");
const gateFocusTitle = document.getElementById("gateFocusTitle");
const gateFocusEnter = document.getElementById("gateFocusEnter");
const gateway = document.getElementById("gateway");
const innerRoom = document.getElementById("innerRoom");
const backButton = document.getElementById("backButton");
const previousRoom = document.getElementById("previousRoom");
const nextRoom = document.getElementById("nextRoom");
const roomProgress = document.getElementById("roomProgress");
const roomSections = [...document.querySelectorAll("[data-room]")];
const consciousnessScene = document.getElementById("consciousnessScene");
const treePortal = document.getElementById("treePortal");
const treeMap = document.getElementById("treeMap");
const treeMapBack = document.getElementById("treeMapBack");
const toast = document.getElementById("gateToast");

let selectedGateIndex = null;
let activeRoomIndex = 0;
let mobileImagePosition = 0.5;
let toastTimer;

gates.forEach((gate, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gate";
  button.style.setProperty("--gate-color", gate.color);
  button.dataset.roman = gate.roman;
  button.setAttribute("aria-label", `${gate.roman}. ${gate.title}`);
  button.title = gate.title;
  button.addEventListener("click", () => handleGateChoice(index));
  gatesRoot.appendChild(button);

  const navButton = document.createElement("button");
  navButton.type = "button";
  navButton.className = "mobile-gate-nav__button";
  navButton.textContent = gate.roman;
  navButton.setAttribute("aria-label", `${gate.roman}. ${gate.title}`);
  navButton.addEventListener("click", () => {
    if (isMobileTemple()) focusGate(index);
    else handleGateChoice(index);
  });
  mobileGateNav.appendChild(navButton);
});

roomSections.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "room-nav__dot";
  dot.setAttribute("aria-label", `Открыть комнату ${index + 1}`);
  dot.addEventListener("click", () => showRoom(index));
  roomProgress.appendChild(dot);
});

function isMobileTemple() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function renderedImageMetrics() {
  const viewportWidth = temple.clientWidth;
  const viewportHeight = temple.clientHeight;
  const imageWidth = templeImage.naturalWidth || 1672;
  const imageHeight = templeImage.naturalHeight || 941;
  const scale = Math.max(viewportWidth / imageWidth, viewportHeight / imageHeight);
  const renderedWidth = imageWidth * scale;
  const renderedHeight = imageHeight * scale;
  const horizontalOverflow = viewportWidth - renderedWidth;
  const offsetX = horizontalOverflow * (isMobileTemple() ? mobileImagePosition : 0.5);
  return {
    viewportWidth,
    viewportHeight,
    renderedWidth,
    renderedHeight,
    offsetX,
    offsetY: (viewportHeight - renderedHeight) / 2
  };
}

function positionGatesOnRenderedImage() {
  const metrics = renderedImageMetrics();
  const gateWidth = metrics.renderedWidth * 0.041;
  const gateHeight = metrics.renderedHeight * 0.32;
  const gateTop = metrics.offsetY + metrics.renderedHeight * 0.325;

  document.querySelectorAll(".gate").forEach((button, index) => {
    const centerX = metrics.offsetX + metrics.renderedWidth * (gates[index].x / 100);
    const visible = centerX + gateWidth / 2 > 2 && centerX - gateWidth / 2 < metrics.viewportWidth - 2;
    button.style.left = `${centerX}px`;
    button.style.top = `${gateTop}px`;
    button.style.width = `${gateWidth}px`;
    button.style.height = `${gateHeight}px`;
    button.classList.toggle("is-outside-view", !visible);
    button.classList.toggle("is-active", index === selectedGateIndex);
    button.tabIndex = visible ? 0 : -1;
  });
}

function imagePositionForGate(index) {
  const metrics = renderedImageMetrics();
  const overflow = metrics.viewportWidth - metrics.renderedWidth;
  if (overflow === 0) return 0.5;
  const desiredOffset = metrics.viewportWidth / 2 - metrics.renderedWidth * (gates[index].x / 100);
  return Math.min(1, Math.max(0, desiredOffset / overflow));
}

function focusGate(index) {
  selectedGateIndex = index;
  if (isMobileTemple()) {
    mobileImagePosition = imagePositionForGate(index);
    templeImage.style.objectPosition = `${mobileImagePosition * 100}% center`;
    window.setTimeout(positionGatesOnRenderedImage, 30);
    window.setTimeout(positionGatesOnRenderedImage, 950);
  }

  document.querySelectorAll(".mobile-gate-nav__button").forEach((button, buttonIndex) => {
    button.classList.toggle("is-active", buttonIndex === index);
    button.setAttribute("aria-current", buttonIndex === index ? "true" : "false");
  });
  positionGatesOnRenderedImage();

  gateFocusNumber.textContent = `${gates[index].roman} · Врата`;
  gateFocusTitle.textContent = gates[index].title.replace("Врата ", "");
  gateFocusEnter.textContent = index === 0 ? "Войти во Врата" : "Пространство пробуждается";
  gateFocusEnter.disabled = index !== 0;
  gateFocus.classList.add("is-visible");
  gateFocus.setAttribute("aria-hidden", "false");
}

function handleGateChoice(index) {
  if (isMobileTemple() && selectedGateIndex !== index) {
    focusGate(index);
    return;
  }
  focusGate(index);
  enterSelectedGate();
}

function enterSelectedGate() {
  if (selectedGateIndex === null) return;
  if (selectedGateIndex !== 0) {
    showToast(`${gates[selectedGateIndex].title} · пространство пробуждается`);
    return;
  }

  const button = document.querySelectorAll(".gate")[selectedGateIndex];
  const gateCenterX = Number.parseFloat(button.style.left) || temple.clientWidth / 2;
  const gateCenterY = (Number.parseFloat(button.style.top) || temple.clientHeight / 2) + (Number.parseFloat(button.style.height) || 0) / 2;
  templeVisual.style.transformOrigin = `${gateCenterX}px ${gateCenterY}px`;
  templeVisual.style.setProperty("--zoom-transform", "scale(3.8)");
  temple.classList.add("is-entering");
  showRoom(0, false);

  window.setTimeout(() => gateway.classList.add("is-open"), 720);
  window.setTimeout(() => {
    temple.classList.add("is-hidden");
    innerRoom.classList.add("is-visible");
    innerRoom.setAttribute("aria-hidden", "false");
  }, 1450);
  window.setTimeout(() => gateway.classList.remove("is-open"), 1850);
}

function showRoom(index, animate = true) {
  activeRoomIndex = Math.min(roomSections.length - 1, Math.max(0, index));
  if (animate) gateway.classList.add("is-open");

  window.setTimeout(() => {
    roomSections.forEach((section, sectionIndex) => {
      const active = sectionIndex === activeRoomIndex;
      section.classList.toggle("room__content--active", active);
      section.setAttribute("aria-hidden", active ? "false" : "true");
    });
    document.querySelectorAll(".room-nav__dot").forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeRoomIndex);
      dot.setAttribute("aria-current", dotIndex === activeRoomIndex ? "step" : "false");
    });
    previousRoom.disabled = activeRoomIndex === 0;
    nextRoom.disabled = activeRoomIndex === roomSections.length - 1;
    if (activeRoomIndex !== 0) closeTreeMap();
    innerRoom.scrollTo({ top: 0, behavior: "auto" });
  }, animate ? 360 : 0);

  if (animate) window.setTimeout(() => gateway.classList.remove("is-open"), 850);
}

function returnToTemple() {
  gateway.classList.add("is-open");
  window.setTimeout(() => {
    innerRoom.classList.remove("is-visible");
    innerRoom.setAttribute("aria-hidden", "true");
    temple.classList.remove("is-hidden", "is-entering");
    templeVisual.style.removeProperty("--zoom-transform");
    templeVisual.style.transformOrigin = "50% 50%";
    closeTreeMap();
    positionGatesOnRenderedImage();
  }, 520);
  window.setTimeout(() => gateway.classList.remove("is-open"), 1200);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2300);
}

function resetResponsiveTemple() {
  if (!isMobileTemple()) {
    mobileImagePosition = 0.5;
    templeImage.style.objectPosition = "center";
  }
  positionGatesOnRenderedImage();
}

function openTreeMap() {
  consciousnessScene.classList.add("is-tree-open");
  treeMap.setAttribute("aria-hidden", "false");
}

function closeTreeMap() {
  consciousnessScene.classList.remove("is-tree-open");
  treeMap.setAttribute("aria-hidden", "true");
}

if (templeImage.complete) positionGatesOnRenderedImage();
else templeImage.addEventListener("load", positionGatesOnRenderedImage, { once: true });

gateFocusEnter.addEventListener("click", enterSelectedGate);
backButton.addEventListener("click", returnToTemple);
treePortal.addEventListener("click", openTreeMap);
treeMapBack.addEventListener("click", closeTreeMap);
document.querySelectorAll("[data-target-room]").forEach((button) => {
  button.addEventListener("click", () => showRoom(Number(button.dataset.targetRoom)));
});
document.querySelectorAll("[data-future-node]").forEach((button) => {
  button.addEventListener("click", () => showToast(`${button.dataset.futureNode} · пространство пробуждается`));
});
previousRoom.addEventListener("click", () => showRoom(activeRoomIndex - 1));
nextRoom.addEventListener("click", () => showRoom(activeRoomIndex + 1));
window.addEventListener("resize", resetResponsiveTemple);
window.addEventListener("orientationchange", () => window.setTimeout(resetResponsiveTemple, 120));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && innerRoom.classList.contains("is-visible")) returnToTemple();
});

showRoom(0, false);
