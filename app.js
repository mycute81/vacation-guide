/* ㈜우진디엠씨 · 연차관리 사용 안내 — 작은 동작들 */
(function () {
  'use strict';

  /* ---------- 1. 안내 영상: 큰 재생 버튼 ---------- */
  var video = document.getElementById('guideVideo');
  var overlay = document.getElementById('playOverlay');
  var playBtn = document.getElementById('playBtn');

  if (video && overlay && playBtn) {
    playBtn.addEventListener('click', function () {
      var p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          /* 재생이 막히면 영상 아래 재생 버튼(컨트롤)으로 보면 됩니다. */
        });
      }
    });
    video.addEventListener('play', function () {
      overlay.classList.add('is-hidden');
    });
    video.addEventListener('pause', function () {
      overlay.classList.remove('is-hidden');
    });
    video.addEventListener('ended', function () {
      overlay.classList.remove('is-hidden');
    });
  }

  /* ---------- 2. 사진 크게 보기 (라이트박스) ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lastFocus = null;

  function openLightbox(src, cap, alt) {
    if (!lb) return;
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || cap || '';
    lbCap.textContent = cap || '';
    lb.hidden = false;
    document.body.classList.add('lb-open');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute('src');
    lbImg.alt = '';
    document.body.classList.remove('lb-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.shot-btn') : null;
    if (btn) {
      var img = btn.querySelector('img');
      var fig = btn.closest('figure');
      var capEl = fig ? fig.querySelector('figcaption') : null;
      var cap = capEl ? capEl.textContent.trim() : '';
      if (img) openLightbox(img.currentSrc || img.src, cap, img.alt);
      return;
    }
    if (lb && !lb.hidden && e.target === lb) closeLightbox();
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox();
  });

  /* ---------- 3. 카톡 안내 문구 복사하기 ---------- */
  var copyBtn = document.getElementById('copyBtn');
  var copyMsg = document.getElementById('copyMsg');
  var shareText = document.getElementById('shareText');
  var copyTimer = null;

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      if (ok) resolve();
      else reject(new Error('copy failed'));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  if (copyBtn && shareText && copyMsg) {
    copyBtn.addEventListener('click', function () {
      var text = shareText.textContent.replace(/^\n+|\n+$/g, '');
      copyText(text).then(function () {
        copyBtn.classList.add('done');
        copyBtn.textContent = '✓ 복사됐어요!';
        copyMsg.classList.remove('err');
        copyMsg.textContent = '클립보드에 복사했어요. 카톡 대화창을 길게 눌러 [붙여넣기] 하세요.';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.classList.remove('done');
          copyBtn.textContent = '📋 안내 문구 복사하기';
        }, 3500);
      }).catch(function () {
        copyMsg.classList.add('err');
        copyMsg.textContent = '자동 복사가 안 됐어요. 위 문구를 길게 눌러 직접 선택해서 복사해 주세요.';
      });
    });
  }

  /* ---------- 4. 맨 위로 ---------- */
  var topLink = document.getElementById('topLink');
  if (topLink) {
    topLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
