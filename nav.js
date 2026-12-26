var ABSTRACT_LABELS = {
  en: { show: 'Abstract', hide: 'Hide Abstract' },
  zh: { show: '摘要',     hide: '收起摘要' },
  tw: { show: '摘要',     hide: '隱藏摘要' },
  ko: { show: '초록',     hide: '초록 닫기' },
  ja: { show: '要旨',     hide: '要旨を閉じる' }
};

var LANGS = ['en', 'zh', 'tw', 'ko', 'ja'];

document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const ul = document.querySelector('nav ul');
  if (toggle && ul) {
    toggle.addEventListener('click', function () {
      ul.classList.toggle('open');
    });
  }
  // Restore saved language
  setLang(localStorage.getItem('lang') || 'en');
});

function currentLang() {
  for (var i = 0; i < LANGS.length; i++) {
    if (document.body.classList.contains('lang-' + LANGS[i])) return LANGS[i];
  }
  return 'en';
}

function setLang(lang) {
  LANGS.forEach(function (l) { document.body.classList.remove('lang-' + l); });
  document.body.classList.add('lang-' + lang);
  localStorage.setItem('lang', lang);

  document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('.btn-abstract').forEach(function (b) {
    const ab = b.closest('.paper-item').querySelector('.paper-abstract');
    const open = ab && ab.classList.contains('open');
    b.textContent = open ? ABSTRACT_LABELS[lang].hide : ABSTRACT_LABELS[lang].show;
  });
}

function toggleAbstract(btn) {
  const ab = btn.closest('.paper-item').querySelector('.paper-abstract');
  ab.classList.toggle('open');
  const open = ab.classList.contains('open');
  const lang = currentLang();
  btn.textContent = open ? ABSTRACT_LABELS[lang].hide : ABSTRACT_LABELS[lang].show;
}

function toggleQuestion(btn) {
  const q = btn.closest('.paper-item').querySelector('.paper-question');
  if (q) q.classList.toggle('open');
}
// Site notice: shown on every page until it expires; "Close" hides it for the
// browser session, the 7-day button hides it for seven days.
var NOTICE = {
  id: 'notice-2027-leave',
  expires: Date.parse('2027-03-31T23:59:59+09:00'),
  days: 7
};

function noticeHidden() {
  try {
    if (sessionStorage.getItem(NOTICE.id + '-closed') === '1') return true;
    var until = parseInt(localStorage.getItem(NOTICE.id + '-until') || '0', 10);
    return Date.now() < until;
  } catch (e) { return false; }
}

function closeNotice(snooze) {
  try {
    if (snooze) {
      localStorage.setItem(NOTICE.id + '-until', String(Date.now() + NOTICE.days * 864e5));
    } else {
      sessionStorage.setItem(NOTICE.id + '-closed', '1');
    }
  } catch (e) {}
  var o = document.getElementById('site-notice');
  if (o) o.parentNode.removeChild(o);
  document.removeEventListener('keydown', noticeEsc);
}

function noticeEsc(e) { if (e.key === 'Escape') closeNotice(false); }

function showNotice() {
  if (Date.now() > NOTICE.expires || noticeHidden()) return;
  var o = document.createElement('div');
  o.id = 'site-notice';
  o.className = 'notice-overlay';
  o.innerHTML =
    '<div class="notice-box" role="dialog" aria-modal="true" aria-labelledby="notice-title">' +
      '<button type="button" class="notice-x" aria-label="Close">&times;</button>' +
      '<h3 id="notice-title">' +
        '<span class="en">Welcome to my academic homepage!</span>' +
        '<span class="zh">欢迎访问我的学术主页!</span>' +
        '<span class="tw">歡迎造訪我的學術主頁!</span>' +
        '<span class="ko">제 학술 홈페이지에 오신 것을 환영합니다!</span>' +
        '<span class="ja">私の学術ホームページへようこそ！</span>' +
      '</h3>' +
      '<p>' +
        '<span class="en">I am on leave from January to March 2027<br>I will not reply to emails during this period. Thank you for your understanding!</span>' +
        '<span class="zh">2027年1月至2027年3月我正在休假<br>期间不回复邮件,敬请谅解!</span>' +
        '<span class="tw">2027年1月至2027年3月我正在休假<br>期間不回覆郵件,敬請見諒!</span>' +
        '<span class="ko">2027년 1월부터 2027년 3월까지 휴가 중입니다<br>이 기간에는 이메일에 회신하지 않으니 양해 부탁드립니다!</span>' +
        '<span class="ja">2027年1月から2027年3月まで休暇中です<br>期間中はメールへの返信を控えさせていただきます。ご了承ください！</span>' +
      '</p>' +
      '<p class="notice-wish">' +
        '<span class="en">Merry Christmas and a prosperous New Year!</span>' +
        '<span class="zh">祝圣诞快乐,新年行大运!</span>' +
        '<span class="tw">祝聖誕快樂,新年行大運!</span>' +
        '<span class="ko">메리 크리스마스, 새해 복 많이 받으세요!</span>' +
        '<span class="ja">メリークリスマス、新しい年が幸多き一年となりますように！</span>' +
      '</p>' +
      '<div class="notice-actions">' +
        '<button type="button" class="notice-snooze">' +
          '<span class="en">Don&rsquo;t show for 7 days</span>' +
          '<span class="zh">7天内不再显示</span>' +
          '<span class="tw">7天內不再顯示</span>' +
          '<span class="ko">7일간 보지 않기</span>' +
          '<span class="ja">7日間表示しない</span>' +
        '</button>' +
        '<button type="button" class="notice-close">' +
          '<span class="en">Close</span>' +
          '<span class="zh">关闭</span>' +
          '<span class="tw">關閉</span>' +
          '<span class="ko">닫기</span>' +
          '<span class="ja">閉じる</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(o);
  o.querySelector('.notice-snooze').addEventListener('click', function () { closeNotice(true); });
  o.querySelector('.notice-close').addEventListener('click', function () { closeNotice(false); });
  o.querySelector('.notice-x').addEventListener('click', function () { closeNotice(false); });
  o.addEventListener('click', function (e) { if (e.target === o) closeNotice(false); });
  document.addEventListener('keydown', noticeEsc);
  o.querySelector('.notice-close').focus();
}

document.addEventListener('DOMContentLoaded', showNotice);

// Click events for GoatCounter: language switches, abstracts, research
// questions, paper links, CV buttons, the notice and the hidden link. Paths
// are short English labels so the dashboard groups them across languages.
function gcEvent(path, title) {
  var gc = window.goatcounter;
  if (!gc || typeof gc.count !== 'function') return;
  try { gc.count({ path: path, title: title || path, event: true }); } catch (e) {}
}

function gcPaper(el) {
  var item = el.closest('.paper-item');
  if (!item) return '';
  var t = item.querySelector('.paper-title .en');
  var s = t ? t.textContent.trim() : '';
  return s.split(':')[0].trim();
}

function gcLabel(el) {
  var en = el.querySelector('.en');
  return (en ? en.textContent : el.textContent).replace(/\s+/g, ' ').trim();
}

document.addEventListener('click', function (e) {
  var el = e.target.closest('button, a');
  if (!el) return;
  var page = location.pathname.split('/').pop() || 'index.html';

  if (el.matches('.lang-switch [data-lang]')) {
    var lang = el.getAttribute('data-lang');
    if (lang !== currentLang()) gcEvent('lang-' + lang, 'Language: ' + lang + ' (' + page + ')');
    return;
  }
  if (el.classList.contains('btn-abstract')) {
    var ab = el.closest('.paper-item').querySelector('.paper-abstract');
    if (ab && !ab.classList.contains('open')) gcEvent('abstract: ' + gcPaper(el), 'Abstract opened');
    return;
  }
  if (el.classList.contains('btn-question')) {
    var q = el.closest('.paper-item').querySelector('.paper-question');
    if (q && !q.classList.contains('open')) gcEvent('question: ' + gcPaper(el), 'Research question opened');
    return;
  }
  if (el.closest('.notice-box')) {
    if (el.classList.contains('notice-snooze')) gcEvent('notice: hide 7 days', 'Notice snoozed');
    else gcEvent('notice: close', 'Notice closed');
    return;
  }
  if (el.classList.contains('cv-download')) { gcEvent('cv: download', 'CV downloaded'); return; }
  if (el.classList.contains('cv-fs')) { gcEvent('cv: full screen', 'CV opened full screen'); return; }
  if (el.classList.contains('veiled')) { gcEvent('hidden: occult economics', 'Hidden link clicked'); return; }

  if (el.tagName === 'A' && el.hostname && el.hostname !== location.hostname) {
    var paper = gcPaper(el);
    if (el.closest('.paper-links')) {
      gcEvent('link: ' + gcLabel(el) + ': ' + paper, 'Paper link: ' + el.href);
    } else if (paper) {
      gcEvent('link: citation DOI: ' + paper, 'Citation link: ' + el.href);
    } else {
      gcEvent('out: ' + el.hostname, 'Outbound: ' + el.href);
    }
  }
}, true);
