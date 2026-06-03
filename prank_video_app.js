let loadInterval, progressInterval;
let heartInterval;
let prankTriggered = false;

function show(id) {
  ['screen-welcome', 'screen-loading', 'screen-fake-play', 'screen-error', 'screen-prank'].forEach(s => {
    document.getElementById(s).style.display = 'none';
  });
  document.getElementById(id).style.display = 'block';

  // Pause the video if we transition away from the fake-play screen
  const video = document.getElementById('main-video');
  if (video && id !== 'screen-fake-play') {
    video.pause();
  }

  if (id === 'screen-prank') {
    startHearts();
  } else {
    stopHearts();
  }
}

function startPrank() {
  show('screen-loading');
  let pct = 0;
  const bar = document.getElementById('progress-bar');
  const loadText = document.getElementById('load-text');
  const texts = [
    'กำลังจัดเตรียมความนุ่มฟู... 🧸',
    'เชื่อมต่อเซิร์ฟเวอร์ความรัก... 💕',
    'กำลังถอดรหัสลับความสนุก... 🌸',
    'พร้อมแล้วจ้า! ดูกันเล้ยยย... 🚀'
  ];
  let ti = 0;
  progressInterval = setInterval(() => {
    pct += Math.random() * 8 + 2;
    if (pct > 100) pct = 100;
    bar.style.width = pct + '%';
    if (pct > 25 && ti === 0) { ti = 1; loadText.textContent = texts[1]; }
    if (pct > 55 && ti === 1) { ti = 2; loadText.textContent = texts[2]; }
    if (pct > 80 && ti === 2) { ti = 3; loadText.textContent = texts[3]; }
    if (pct >= 100) {
      clearInterval(progressInterval);
      setTimeout(() => {
        show('screen-fake-play');
        // Trigger auto play and bind event listeners
        clickPlay();
      }, 600);
    }
  }, 150);
}

function clickPlay() {
  const video = document.getElementById('main-video');
  const playOverlay = document.getElementById('play-overlay');

  if (video && playOverlay) {
    // Show the video element and hide the cover overlay
    video.style.display = 'block';
    playOverlay.style.display = 'none';

    // Add native browser controls so the user can pause, seek, and adjust volume
    video.setAttribute('controls', 'true');

    // Play the actual video
    video.play().catch(err => {
      console.warn("Video failed to play:", err);
    });

    // When the video finishes playing, show the prank screen!
    video.onended = () => {
      setTimeout(() => {
        show('screen-prank');
      }, 800);
    };
  }
}

function checkBirthdate(val) {
  // Keeping function signature for compatibility, but it won't be triggered anymore
}

function resetAll() {
  document.getElementById('progress-bar').style.width = '0%';
  document.getElementById('fake-progress').style.width = '0%';

  // Reset the rating display
  const feedback = document.getElementById('rating-feedback');
  if (feedback) feedback.textContent = '';
  const stars = document.querySelectorAll('.star-item');
  stars.forEach(star => {
    star.style.opacity = '0.4';
    star.style.transform = 'scale(1)';
  });

  // Reset the video state
  const video = document.getElementById('main-video');
  const playOverlay = document.getElementById('play-overlay');
  if (video && playOverlay) {
    video.pause();
    video.currentTime = 0;
    video.removeAttribute('controls');
    video.style.display = 'none';
    playOverlay.style.display = 'flex';
  }

  show('screen-welcome');
}

function setRating(val) {
  const stars = document.querySelectorAll('.star-item');
  const feedback = document.getElementById('rating-feedback');
  const responses = [
    'แงงง โกรธเค้าเหรอออ 🥺',
    'อุ้ยยย ปลอบใจกันหน่อยนะะ 🧸',
    'พอยิ้มมุมปากได้เนอะะ 🌸',
    'สนุกใช่ป่ะล่าาา ขอบคุณน้าา 🎉',
    'รักเลยยย! เอาไปแกล้งเพื่อนต่อเลยนะะ 💖'
  ];



  stars.forEach((star, index) => {
    if (index < val) {
      star.style.opacity = '1';
      star.style.transform = 'scale(1.25)';
      star.style.display = 'inline-block';
      star.style.transition = 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    } else {
      star.style.opacity = '0.4';
      star.style.transform = 'scale(1)';
    }
  });

  if (feedback) {
    feedback.textContent = responses[val - 1];
  }
}

function startHearts() {
  stopHearts();
  const app = document.getElementById('app');
  let container = document.getElementById('hearts-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'hearts-container';
    container.className = 'hearts-container';
    app.appendChild(container);
  }

  const emojis = ['💖', '💕', '🐰', '⭐', '✨', '🐾', '🌸', '🍭', '🎀', '🧸'];
  heartInterval = setInterval(() => {
    const particle = document.createElement('div');
    particle.className = 'heart-particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + '%';
    const duration = Math.random() * 1.5 + 1.5; // 1.5s to 3s
    particle.style.animationDuration = duration + 's';
    particle.style.fontSize = Math.random() * 16 + 16 + 'px';
    container.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }, 250);
}

function stopHearts() {
  if (heartInterval) {
    clearInterval(heartInterval);
  }
  const container = document.getElementById('hearts-container');
  if (container) {
    container.innerHTML = '';
  }
}
