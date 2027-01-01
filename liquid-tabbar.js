(function () {
    var COLORS = ["#00e5ff", "#0090ff", "#6a5cff", "#c02bff", "#ff1ea0"];

    var audioCtx = null;

    function pop(bar) {
        if (bar.dataset.sound === "off") {
            return;
        }
        try {
            var Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) {
                return;
            }
            if (!audioCtx) {
                audioCtx = new Ctx();
            }
            if (audioCtx.state === "suspended") {
                audioCtx.resume();
            }
            var now = audioCtx.currentTime;
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(940, now + 0.09);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.16);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.2);
        } catch (err) {
            return;
        }
    }

    function measure(bar, tab) {
        var barRect = bar.getBoundingClientRect();
        var tabRect = tab.getBoundingClientRect();
        var width = tabRect.width + 14;
        var height = tabRect.height + 26;
        return {
            left: tabRect.left - barRect.left - 7,
            width: width,
            height: height,
            centerX: tabRect.left - barRect.left + tabRect.width / 2,
            centerY: tabRect.top - barRect.top + tabRect.height / 2
        };
    }

    function place(blob, spot) {
        blob.style.left = spot.left + "px";
        blob.style.width = spot.width + "px";
        blob.style.height = spot.height + "px";
    }

    function spray(bar, spot) {
        for (var i = 0; i < 12; i++) {
            var drop = document.createElement("span");
            var size = 4 + Math.random() * 7;
            var color = COLORS[Math.floor(Math.random() * COLORS.length)];
            drop.className = "liquid-droplet";
            drop.style.width = size + "px";
            drop.style.height = size + "px";
            drop.style.left = (spot.centerX - size / 2) + "px";
            drop.style.top = (spot.centerY - spot.height / 2) + "px";
            drop.style.background = "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), " + color + " 65%)";
            drop.style.boxShadow = "0 0 10px " + color;
            bar.appendChild(drop);
            var driftX = (Math.random() - 0.5) * 130;
            var riseY = -(34 + Math.random() * 58);
            var fallY = riseY + 30 + Math.random() * 26;
            var anim = drop.animate([
                { transform: "translate(0, 6px) scale(0.4)", opacity: 0 },
                { transform: "translate(" + driftX * 0.6 + "px, " + riseY + "px) scale(1)", opacity: 0.95, offset: 0.45 },
                { transform: "translate(" + driftX + "px, " + fallY + "px) scale(0.55)", opacity: 0 }
            ], {
                duration: 560 + Math.random() * 320,
                easing: "cubic-bezier(0.22, 0.8, 0.36, 1)"
            });
            anim.onfinish = (function (node) {
                return function () { node.remove(); };
            })(drop);
        }
    }

    function morph(blob, from, to) {
        var spanLeft = Math.min(from.left, to.left);
        var spanWidth = Math.abs(to.left - from.left) + to.width;
        var ribbonHeight = Math.max(26, to.height * 0.58);
        var balloonWidth = Math.max(to.width * 0.92, to.height * 1.5);
        var balloonHeight = to.height * 1.42;
        var balloonLeft = to.centerX - balloonWidth / 2;
        place(blob, to);
        blob.animate([
            { left: from.left + "px", width: from.width + "px", height: from.height + "px", borderRadius: "999px", offset: 0 },
            { left: spanLeft + "px", width: spanWidth + "px", height: ribbonHeight + "px", borderRadius: "999px", offset: 0.34 },
            { left: balloonLeft + "px", width: balloonWidth + "px", height: balloonHeight + "px", borderRadius: "48% 52% 55% 45% / 58% 55% 45% 42%", offset: 0.62 },
            { left: (to.left + to.width * 0.04) + "px", width: (to.width * 0.92) + "px", height: (to.height * 0.86) + "px", borderRadius: "999px", offset: 0.8 },
            { left: (to.left - to.width * 0.02) + "px", width: (to.width * 1.04) + "px", height: (to.height * 1.07) + "px", borderRadius: "999px", offset: 0.92 },
            { left: to.left + "px", width: to.width + "px", height: to.height + "px", borderRadius: "999px", offset: 1 }
        ], {
            duration: 620,
            easing: "cubic-bezier(0.68, -0.6, 0.32, 1.6)"
        });
    }

    function pulse(blob, spot) {
        blob.animate([
            { width: spot.width + "px", height: spot.height + "px", left: spot.left + "px", offset: 0 },
            { width: (spot.width * 0.9) + "px", height: (spot.height * 1.32) + "px", left: (spot.centerX - spot.width * 0.45) + "px", offset: 0.4 },
            { width: (spot.width * 1.05) + "px", height: (spot.height * 0.9) + "px", left: (spot.centerX - spot.width * 0.525) + "px", offset: 0.72 },
            { width: spot.width + "px", height: spot.height + "px", left: spot.left + "px", offset: 1 }
        ], {
            duration: 520,
            easing: "cubic-bezier(0.68, -0.6, 0.32, 1.6)"
        });
    }

    function init(bar) {
        if (!bar || bar.dataset.liquidReady === "1") {
            return bar;
        }
        var tabs = Array.prototype.slice.call(bar.querySelectorAll(".liquid-tab"));
        if (!tabs.length) {
            return bar;
        }
        bar.dataset.liquidReady = "1";
        var blob = bar.querySelector(".liquid-blob");
        if (!blob) {
            blob = document.createElement("span");
            blob.className = "liquid-blob";
            bar.insertBefore(blob, bar.firstChild);
        }
        var active = bar.querySelector(".liquid-tab.active") || tabs[0];
        tabs.forEach(function (tab) {
            tab.classList.toggle("active", tab === active);
        });
        place(blob, measure(bar, active));

        tabs.forEach(function (tab, index) {
            tab.addEventListener("click", function () {
                var to = measure(bar, tab);
                pop(bar);
                spray(bar, to);
                if (tab === active) {
                    pulse(blob, to);
                    return;
                }
                var from = measure(bar, active);
                active = tab;
                tabs.forEach(function (item) {
                    item.classList.toggle("active", item === tab);
                });
                morph(blob, from, to);
                bar.dispatchEvent(new CustomEvent("liquid-tabbar:change", {
                    bubbles: true,
                    detail: { index: index, tab: tab }
                }));
            });
        });

        var resizeTimer = null;
        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                place(blob, measure(bar, active));
            }, 60);
        });
        if (window.ResizeObserver) {
            new ResizeObserver(function () {
                place(blob, measure(bar, active));
            }).observe(bar);
        }
        return bar;
    }

    function autoInit() {
        document.querySelectorAll("[data-liquid-tabbar]").forEach(function (bar) {
            init(bar);
        });
    }

    window.LiquidTabbar = { init: init, autoInit: autoInit };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", autoInit);
    } else {
        autoInit();
    }
})();
