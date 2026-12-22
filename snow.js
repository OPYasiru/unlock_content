// Snowfall Effect (Exact ❄ & • style from download.html, adapted for full-screen)
(function () {
    if (document.getElementById("custom-xmas-snow")) return;

    var css = [
        "#custom-xmas-snow{",
        "position:fixed;inset:0;width:100vw;height:100vh;",
        "overflow:hidden;pointer-events:none;z-index:0;",
        "}",
        ".sk-xmas-flake{",
        "position:absolute;top:-24px;color:#ffffff;",
        "user-select:none;pointer-events:none;",
        "text-shadow:0 0 4px rgba(255,255,255,0.7);",
        "animation:skFullSnow linear infinite;",
        "will-change:transform;",
        "}",
        "@keyframes skFullSnow{",
        "0%{transform:translate3d(0,-10px,0) rotate(0deg);}",
        "100%{transform:translate3d(40px,105vh,0) rotate(180deg);}",
        "}",
        "@media (max-width:749px){",
        ".sk-xmas-flake:nth-child(n+26){display:none;}",
        "}",
        "@media (prefers-reduced-motion:reduce){",
        "#custom-xmas-snow{display:none;}",
        "}"
    ].join("");

    var styleEl = document.createElement("style");
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    var container = document.createElement("div");
    container.id = "custom-xmas-snow";
    container.setAttribute("aria-hidden", "true");

    // 40 flakes (mobile shows first 25, just like the original)
    var totalFlakes = 40;
    for (var i = 0; i < totalFlakes; i++) {
        var flake = document.createElement("span");
        flake.className = "sk-xmas-flake";

        var isSymbol = i % 2 === 0;
        flake.textContent = isSymbol ? "❄" : "•";

        var left = ((i * 37) % 97) + 1;
        var size = isSymbol ? (8 + (i % 7)) : (6 + (i % 8));
        var duration = isSymbol ? (8 + (i % 5) * 1.5) : (5 + (i % 4) * 1.5);
        var delay = -((i * 1.7) % 14);

        flake.style.left = left + "%";
        flake.style.fontSize = size + "px";
        flake.style.opacity = "0.8";
        flake.style.animationDuration = duration + "s";
        flake.style.animationDelay = delay + "s";

        container.appendChild(flake);
    }

    document.body.appendChild(container);
})();
