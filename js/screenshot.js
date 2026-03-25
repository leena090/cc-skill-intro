/**
 * Visual QA — 주요 슬라이드 스크린샷 촬영
 * 사용법: node js/screenshot.js
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1920, height: 1080 });

    const filePath = path.resolve(__dirname, '..', 'index.html');
    await page.goto('file://' + filePath);
    await page.waitForTimeout(2000);

    // 스크린샷 저장 폴더
    const ssDir = path.resolve(__dirname, '..', 'screenshots');
    if (!fs.existsSync(ssDir)) fs.mkdirSync(ssDir);

    // 촬영할 슬라이드 번호 (표지, 주요 콘텐츠, 마무리)
    const targets = [1, 2, 5, 6, 10, 11, 16, 21, 25, 27];

    for (const num of targets) {
        // 해당 슬라이드로 이동
        await page.evaluate((n) => {
            document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
            const target = document.getElementById('slide-' + n);
            if (target) target.classList.add('active');
        }, num);
        await page.waitForTimeout(500);

        await page.screenshot({
            path: path.join(ssDir, `slide-${String(num).padStart(2, '0')}.png`),
            fullPage: false
        });
        console.log(`  ✅ 슬라이드 ${num} 촬영 완료`);
    }

    console.log(`\n총 ${targets.length}장 스크린샷 저장 → ${ssDir}`);
    await browser.close();
})();
