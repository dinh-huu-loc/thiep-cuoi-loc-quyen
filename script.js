// Đếm ngược đến buổi nhóm họ nhà gái: 18:00 ngày 18/12/2026. Có thể đổi nếu giờ thực tế khác.
const weddingDate = new Date("2026-12-18T00:00:00+07:00");
function tick() {
    const d = weddingDate - Date.now(); if (d <= 0) { document.getElementById("countdown").textContent = "Hôm nay là ngày vui của chúng mình!"; return }
    const v = { days: Math.floor(d / 86400000), hours: Math.floor(d / 3600000) % 24, minutes: Math.floor(d / 60000) % 60, seconds: Math.floor(d / 1000) % 60 };
    Object.entries(v).forEach(([k, n]) => document.getElementById(k).textContent = String(n).padStart(2, "0"))
}
tick(); setInterval(tick, 1000);

// Dán URL /exec của Google Apps Script vào chuỗi bên dưới sau khi deploy.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoT3jUtg6TzNPbFxawIA2W7n-nTWKpyBZv6LWtCwdVaYhhIiTSwpfyVbYwCSBYV4k-/exec";
const form = document.getElementById("rsvpForm"), status = document.getElementById("formStatus");
form.addEventListener("submit", async e => {
    e.preventDefault(); if (form.elements.namedItem("website").value) return;
    if (!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")) { status.textContent = "Chưa cấu hình kết nối Google Sheets."; return }
    const btn = form.querySelector("button"); btn.disabled = true; btn.textContent = "ĐANG GỬI...";
    const body = new URLSearchParams();["name", "phone", "attendance", "guests", "message", "website"].forEach(k => body.set(k, form.elements.namedItem(k).value.trim()));
    try { await fetch(GOOGLE_SCRIPT_URL, { method: "POST", mode: "no-cors", body }); status.textContent = "Đã gửi yêu cầu xác nhận. Cảm ơn bạn! Gia đình sẽ kiểm tra thông tin."; form.reset() }
    catch (err) { console.error(err); status.textContent = "Gửi chưa thành công. Vui lòng thử lại hoặc liên hệ gia đình." }
    finally { btn.disabled = false; btn.textContent = "GỬI XÁC NHẬN" }
});

// // Trình duyệt chỉ cho phát nhạc sau khi khách bấm.
// const audio = document.getElementById("music"), musicBtn = document.getElementById("musicButton"); let playing = false;
// musicBtn.addEventListener("click", async () => { try { if (playing) { audio.pause(); musicBtn.textContent = "♫" } else { await audio.play(); musicBtn.textContent = "Ⅱ" } playing = !playing } catch (e) { alert("Thêm file assets/wedding.mp3 để bật nhạc nền.") } });

// Nhạc nền thiệp cưới
// const audio = document.getElementById("music");
// const musicBtn = document.getElementById("musicButton");

let playing = false;
let userPaused = false;

// Cập nhật nút nhạc
function updateButton() {
    musicBtn.textContent = playing ? "Ⅱ" : "♫";
}

// Tự phát nhạc
// async function autoPlayMusic() {
//     try {
//         audio.volume = 0.5;
//         audio.loop = true;

//         await audio.play();

//         playing = true;
//         updateButton();

//         console.log("Nhạc đang phát");
//     } catch (error) {
//         playing = false;
//         updateButton();

//         console.log("Trình duyệt đã chặn tự động phát nhạc");
//     }
// }

// Khi khách bấm nút nhạc
// musicBtn.addEventListener("click", async () => {
//     if (playing) {
//         audio.pause();
//         playing = false;
//         userPaused = true;
//     } else {
//         userPaused = false;
//         await autoPlayMusic();
//     }

//     updateButton();
// });

// Thử phát ngay khi trang tải xong
// if (document.readyState === "loading") {
//     document.addEventListener("DOMContentLoaded", autoPlayMusic);
// } else {
//     autoPlayMusic();
// }

// Hiện dần nội dung khi khách cuộn đến từng phần.
const revealTargets = document.querySelectorAll(
    "main .section > p, main .section > h2, main .section > .main-photo, " +
    "main .section > .names, main .section > .countdown, main .section > .paper, " +
    "main .section > form, main .section > small, main .section > .symbol, " +
    "main .section > .script, main .section .two > article, main .section .gallery > div"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(element => element.classList.add("is-visible"));
} else {
    const revealOrder = new Map();
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealTargets.forEach(element => {
        const order = revealOrder.get(element.parentElement) || 0;
        revealOrder.set(element.parentElement, order + 1);
        element.classList.add("reveal-item");
        element.style.setProperty("--reveal-delay", `${Math.min(order, 3) * 90}ms`);
        revealObserver.observe(element);
    });
}

// const openingScreen = document.getElementById("openingScreen");
// const openInvitation = document.getElementById("openInvitation");

// openInvitation.addEventListener("click", () => {
//     window.scrollTo({ top: 0, behavior: "instant" });
//     openingScreen.classList.add("is-opening");
//     document.body.classList.remove("invitation-closed");
//     openInvitation.disabled = true;

//     window.setTimeout(() => {
//         openingScreen.hidden = true;
//         document.querySelector(".cover .btn").focus({ preventScroll: true });
//     }, reduceMotion ? 0 : 650);
// });

// Click mở thiệp
const openingScreen = document.getElementById("openingScreen");
const openInvitation = document.getElementById("openInvitation");

// Lấy nhạc nền và nút điều khiển nhạc
const audio = document.getElementById("music");
const musicBtn = document.getElementById("musicButton");

// let playing = false;

openInvitation.addEventListener("click", async () => {

    // 1. Mở thiệp
    window.scrollTo({ top: 0, behavior: "instant" });
    openingScreen.classList.add("is-opening");
    document.body.classList.remove("invitation-closed");
    openInvitation.disabled = true;

    // 2. Phát nhạc ngay khi khách chạm mở thiệp
    if (audio) {
        audio.volume = 0.5;
        audio.loop = true;

        try {
            await audio.play();
            playing = true;

            if (musicBtn) {
                musicBtn.textContent = "Ⅱ";
            }

            console.log("Nhạc cưới đang phát");
        } catch (error) {
            playing = false;
            console.log("Không thể phát nhạc:", error);
        }
    }

    // 3. Hoàn tất hiệu ứng mở thiệp
    window.setTimeout(() => {
        openingScreen.hidden = true;

        document.querySelector(".cover .btn")
            ?.focus({ preventScroll: true });

    }, reduceMotion ? 0 : 650);
});

