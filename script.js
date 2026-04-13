var openedAt = new Date();

function setGreeting() {
  var h = openedAt.getHours();
  var el = document.getElementById('greeting');
  if (!el) return;

  if (h < 12)      el.textContent = 'Good morning';
  else if (h < 17) el.textContent = 'Good afternoon';
  else             el.textContent = 'Good evening';
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function tick() {
  var now = new Date();

  var clockEl   = document.getElementById('clock');
  var openedEl  = document.getElementById('opened-at');
  var elapsedEl = document.getElementById('elapsed');

  if (clockEl)  clockEl.textContent  = formatTime(now);
  if (openedEl) openedEl.textContent = 'opened at ' + formatTime(openedAt);

  if (elapsedEl) {
    var totalSecs = Math.floor((now - openedAt) / 1000);
    var mins = Math.floor(totalSecs / 60);
    var secs = totalSecs % 60;

    if (mins === 0) {
      elapsedEl.textContent = totalSecs + ' second' + (totalSecs !== 1 ? 's' : '') + ' of your morning, mine';
    } else {
      elapsedEl.textContent = mins + ' min' + (mins !== 1 ? 's' : '') + ' ' + secs + 's of your morning, mine';
    }
  }
}

setGreeting();
tick();
setInterval(tick, 1000);
