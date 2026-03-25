#!/bin/bash
# deploy.sh — 오버플로우 게이트 내장 배포 스크립트
# 사용법: bash deploy.sh "커밋 메시지"

set -e

MSG="${1:-update: ebook 수정}"

echo ""
echo "============================================"
echo "  Phase 4: OVERFLOW GATE 실행"
echo "============================================"

# Playwright 오버플로우 검사
node js/check-overflow.js
if [ $? -ne 0 ]; then
    echo ""
    echo "❌ OVERFLOW GATE FAILED — 배포 중단"
    echo "위반 슬라이드를 수정한 후 다시 실행하세요."
    exit 1
fi

echo ""
echo "============================================"
echo "  ✅ GATE PASS — 배포 시작"
echo "============================================"

# Git 커밋 + 푸시
git add .
git commit -m "$MSG"
git push

# Vercel 프로덕션 배포
npx vercel --prod --yes

echo ""
echo "============================================"
echo "  🚀 배포 완료!"
echo "============================================"
