(function () {
    'use strict';

    // Hàm kiểm tra và chuyển hướng nếu là trang Reel
    function redirectIfReel() {
        const path = window.location.pathname;
        if (
            path.startsWith("/reel/") ||
            path.startsWith("/reels/") ||
            path.startsWith("/watch/reels/") ||
            path.includes("/videos/10")
        ) {
            console.log("[FB Reel Blocker] Phát hiện trang reel, chuyển hướng về trang chủ!");
            window.stop();
            window.location.replace("https://www.facebook.com/");
        } else {
            // Debug log
            // console.log("[FB Reel Blocker] Không phải trang reel:", path);
        }
    }

    // Lưu lại URL cuối cùng
    let lastHref = location.href;

    // Hàm log và kiểm tra chuyển hướng khi URL thay đổi
    function logAndRedirect() {
        if (location.href !== lastHref) {
            lastHref = location.href;
            console.log("[FB URL CHANGE]", location.href);
            redirectIfReel();
        }
    }

    // Kiểm tra định kỳ mỗi 200ms
    setInterval(logAndRedirect, 200);

    // Chờ đến khi document.body sẵn sàng rồi mới gắn MutationObserver
    function waitForBodyAndObserve() {
        if (document.body) {
            const observer = new MutationObserver(logAndRedirect);
            observer.observe(document.body, { childList: true, subtree: true });
        } else {
            setTimeout(waitForBodyAndObserve, 50);
        }
    }
    waitForBodyAndObserve();

    // Monkey patch History API
    const originalPushState = history.pushState;
    history.pushState = function (...args) {
        originalPushState.apply(this, args);
        logAndRedirect();
    };

    const originalReplaceState = history.replaceState;
    history.replaceState = function (...args) {
        originalReplaceState.apply(this, args);
        logAndRedirect();
    };

    // Lắng nghe sự kiện popstate (Back/Forward)
    window.addEventListener('popstate', logAndRedirect);

    // Kiểm tra ngay khi trang được tải lần đầu
    redirectIfReel();
})();