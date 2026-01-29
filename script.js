function show(pageId) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}

function goLoading() {
  show('loading');

  let progress = 0;
  const bar = document.getElementById("progress-bar");
  const text = document.getElementById("progress-text");

  const timer = setInterval(() => {
    progress += 5;
    bar.style.width = progress + "%";
    text.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        show('lock');
      }, 500);
    }
  }, 100);
}


function checkCode() {
  const code = document.getElementById('code').value;

  if (code === "010251") {
    show('success');
  } else {
    alert("รหัสไม่ถูกน้า 😝");
  }
}
