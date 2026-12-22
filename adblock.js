// Lightweight & Low-False-Positive Ad Blocker Detector
(function () {
    function showAdBlockWarning() {
        if (typeof Swal === "undefined") {
            alert("Ad Blocker Detected! Please disable your Ad Blocker and refresh the page.");
            return;
        }

        Swal.fire({
            icon: "warning",
            title: "Ad Blocker Detected!",
            html: "Please disable your Ad Blocker (or Brave Shields) and refresh the page to unlock your file.",
            confirmButtonText: '<i class="fa-solid fa-rotate-right"></i> I Disabled It (Refresh)',
            allowOutsideClick: false,
            allowEscapeKey: false,
            confirmButtonColor: "#8b5cf6"
        }).then(() => {
            window.location.reload();
        });
    }

    function checkDomBait() {
        return new Promise((resolve) => {
            const bait = document.createElement("div");
            bait.className = "pub_300x250 pub_300x250m pub_728x90 text-ad textAd text_ad text_ads adsbox ad-banner";
            bait.setAttribute("aria-hidden", "true");
            bait.style.cssText =
                "width:1px!important;height:1px!important;position:fixed!important;left:-10000px!important;top:-1000px!important;pointer-events:none!important;";
            document.body.appendChild(bait);

            setTimeout(() => {
                const style = window.getComputedStyle(bait);
                const isBlocked =
                    !bait.isConnected ||
                    bait.offsetHeight === 0 ||
                    bait.offsetWidth === 0 ||
                    style.display === "none" ||
                    style.visibility === "hidden" ||
                    style.opacity === "0";

                bait.remove();
                resolve(isBlocked);
            }, 150);
        });
    }

    function checkNetworkBlock() {
        return new Promise((resolve) => {
            const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
            const timeoutId = controller ? setTimeout(() => controller.abort(), 3000) : null;

            fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
                method: "HEAD",
                mode: "no-cors",
                cache: "no-store",
                signal: controller ? controller.signal : undefined
            })
                .then(() => {
                    if (timeoutId) clearTimeout(timeoutId);
                    resolve(false); // Blocked නැහැ
                })
                .catch((err) => {
                    if (timeoutId) clearTimeout(timeoutId);
                    // Slow internet timeout නිසා abort වුණොත් false positive දෙන්න එපා
                    if (err && err.name === "AbortError") {
                        resolve(false);
                    } else {
                        resolve(true);
                    }
                });
        });
    }

    async function runDetector() {
        // Offline නම් check කරන්න එපා
        if (!navigator.onLine) return;

        const domBlocked = await checkDomBait();
        if (domBlocked) {
            showAdBlockWarning();
            return;
        }

        const netBlocked = await checkNetworkBlock();
        if (netBlocked) {
            showAdBlockWarning();
        }
    }

    if (document.readyState === "complete") {
        runDetector();
    } else {
        window.addEventListener("load", runDetector, { once: true });
    }
})();
