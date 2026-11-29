(function () {
  const emojis = ["🧸", "🌸", "🦋", "🍓", "🕯️", "🪞", "🌷"];

  const style = document.createElement("style");
  style.textContent = `
    .emoji-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
}

    .floating-emoji {
      position: absolute;
      font-size: 24px;
      opacity: 0.9;
      user-select: none;
      animation: emojiBounceSway 3s ease-in-out infinite;
      will-change: transform;
    }

    @keyframes emojiBounceSway {
      0%, 100% {
        transform: translate3d(0, 0, 0) rotate(-8deg) scale(1);
      }
      50% {
        transform: translate3d(0, -14px, 0) rotate(9deg) scale(1.15);
      }
    }

    .img-float-box {
      display: block;
      width: fit-content;
      max-width: 100%;
      margin: 20px auto;
      position: relative;
      z-index: 1;
      animation: imageFloatGentle 3.8s ease-in-out infinite;
    }

    .img-float-box img {
      margin: 0 auto !important;
      transition: transform 0.25s ease, box-shadow 0.3s ease;
      cursor: pointer;
    }

    .img-float-box img:hover {
      transform: scale(1.04);
      box-shadow: 0 12px 28px rgba(230, 214, 250, 0.25);
    }

    @keyframes imageFloatGentle {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    body > *:not(.emoji-layer) {
      position: relative;
      z-index: 1;
    }
  `;
  document.head.appendChild(style);

  const oldLayer = document.querySelector(".emoji-layer");
  if (oldLayer) oldLayer.remove();

  const layer = document.createElement("div");
  layer.className = "emoji-layer";
  layer.setAttribute("aria-hidden", "true");

  const positions = [
    { top: "8%", left: "8%" },
    { top: "10%", left: "86%" },
    { top: "24%", left: "5%" },
    { top: "26%", left: "90%" },
    { top: "48%", left: "6%" },
    { top: "50%", left: "89%" },
    { top: "72%", left: "8%" },
    { top: "74%", left: "86%" },
    { top: "88%", left: "16%" },
    { top: "88%", left: "80%" },
    { top: "14%", left: "48%" },
    { top: "92%", left: "48%" }
  ];

  positions.forEach((pos, idx) => {
    const span = document.createElement("span");
    span.className = "floating-emoji";
    span.textContent = emojis[idx % emojis.length];
    span.style.top = pos.top;
    span.style.left = pos.left;
    span.style.animationDelay = `${(idx * 0.28).toFixed(2)}s`;
    span.style.animationDuration = `${(2.8 + (idx % 3) * 0.4).toFixed(2)}s`;
    layer.appendChild(span);
  });

  document.body.prepend(layer);

  const mainImg = document.querySelector("img");
  if (mainImg && !mainImg.parentElement.classList.contains("img-float-box")) {
    const box = document.createElement("div");
    box.className = "img-float-box";
    mainImg.parentNode.insertBefore(box, mainImg);
    box.appendChild(mainImg);

    mainImg.addEventListener("click", () => {
      mainImg.style.transform = "scale(1.08) rotate(2deg)";
      setTimeout(() => {
        mainImg.style.transform = "";
      }, 260);
    });
  }
})();
