'use strict';

const num    = document.getElementById('num');
const btn    = document.getElementById('btn');
const err    = document.getElementById('error');
const img    = document.getElementById('img');
const meta   = document.getElementById('meta');
const viewer = document.getElementById('viewer');

/* 入力チェック（上限なし） */
function validate() {
  if (num.value === '') {
    btn.disabled = true;
    err.textContent = '';
    return false;
  }

  const v = parseInt(num.value, 10);
  const ok = v >= 1;

  btn.disabled = !ok;
  err.textContent = ok ? '' : '数値が不正です';
  return ok;
}

num.addEventListener('input', validate);

/* 読み込み成功 */
img.addEventListener('load', () => {
  viewer.classList.remove('error');
  meta.textContent =
    `${img.naturalWidth} × ${img.naturalHeight}px`;
});

/* 読み込み失敗 */
img.addEventListener('error', () => {
  viewer.classList.add('error');
  meta.textContent = '';
});

/* 検索 */
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;

  viewer.classList.remove('error');
  meta.textContent = 'loading...';

  img.src =
    `https://pict.zu-ga.net/pict.php?n=${num.value}&_=${Date.now()}`;
});

/* 初期表示 */
img.src = 'https://pict.zu-ga.net/pict.php?n=1';
