let name = "Hrithvi ❤️"; // change name

const music = document.getElementById("music");
const typingSound = document.getElementById("typingSound");
const popSound = document.getElementById("popSound");

const textEl = document.getElementById("text");
const choicesEl = document.getElementById("choices");

let isTyping = false;

// 🚀 START
function startGame() {
  document.getElementById("start").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  music.play();
  sceneIntro();
}

// 💬 TYPING EFFECT
function typeText(text, callback) {
  isTyping = true;
  textEl.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    textEl.innerHTML += text[i];

    if (i % 2 === 0) {
      typingSound.currentTime = 0;
      typingSound.play();
    }

    i++;

    if (i >= text.length) {
      clearInterval(interval);
      typingSound.pause();
      isTyping = false;
      if (callback) callback();
    }
  }, 40);
}

// 💖 INTRO
function sceneIntro() {
  typeText("Hey... I made something just for you ❤️", () => {
    showChoices([
      ["What is it? 👀", sceneFeelings]
    ]);
  });
}

// 💬 FEELINGS
function sceneFeelings() {
  typeText("I don’t always say things perfectly... but I really like you 🥺", () => {
    showChoices([
      ["Really? 🤨", sceneMadMeter]
    ]);
  });
}

// 🎚️ SLIDER (MAIN PART)
function sceneMadMeter() {
  typeText("Okay tell me honestly... how much do you like me? 😳", () => {

    choicesEl.innerHTML = "";

    const box = document.createElement("div");

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = 0;
    slider.max = 100;
    slider.value = 50;
    slider.className = "slider";

    const response = document.createElement("p");
    response.innerText = "Move it... 👀";

    const img = document.createElement("img");
    img.style.width = "200px";
    img.style.marginTop = "10px";
    img.style.borderRadius = "15px";

    slider.oninput = () => {
      let val = slider.value;

      if (val > 70) {
        response.innerText = "WAIT... you like me THIS much?! 😳❤️";
        img.src = "happy.jpg";
      } 
      else if (val > 40) {
        response.innerText = "Hmm… okay okay I see something 👀";
        img.src = "neutral.jpg";
      } 
      else {
        response.innerText = "Ouch... that hurt 😭💔";
        img.src = "angry.jpg";
      }
    };

    const nextBtn = document.createElement("button");
    nextBtn.innerText = "Continue 💖";
    nextBtn.onclick = sceneProposal;

    box.appendChild(slider);
    box.appendChild(response);
    box.appendChild(img);
    box.appendChild(nextBtn);

    choicesEl.appendChild(box);
  });
}

// 💍 PROPOSAL MOMENT
function sceneProposal() {
  typeText(`So ${name}... I just want to ask you something 🥺`, () => {
    showChoices([
      ["What? 😳", finalQuestion]
    ]);
  });
}

function finalQuestion() {
  typeText("Will you be mine? 💖", () => {
    showChoices([
      ["Yes ❤️", endingYes],
      ["No 😏", endingNo]
    ]);
  });
}

// 😏 NO OPTION (FUNNY TRAP)
function endingNo() {
  typeText("That’s not really an option 😌", () => {
    showChoices([
      ["Okay fine... Yes ❤️", endingYes]
    ]);
  });
}

// 💖 YES ENDING
function endingYes() {
  document.body.innerHTML = `<div class="center"><h1>You just made me the happiest person ❤️</h1></div>`;

  setTimeout(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "absolute";
    heart.style.top = "50%";
    heart.style.left = "50%";
    heart.style.transform = "translate(-50%,-50%) scale(0)";
    heart.style.fontSize = "80px";
    heart.style.transition = "0.5s";

    document.body.appendChild(heart);
    popSound.play();

    setTimeout(() => {
      heart.style.transform = "translate(-50%,-50%) scale(1.5)";
    }, 50);

    setTimeout(() => {
      heart.style.animation = "heartbeat 1.8s infinite";
    }, 600);

  }, 500);
}

// 🎯 BUTTON SYSTEM
function showChoices(arr) {
  choicesEl.innerHTML = "";

  arr.forEach(choice => {
    const btn = document.createElement("button");
    btn.innerText = choice[0];

    btn.onclick = () => {
      if (isTyping) return;
      choicesEl.innerHTML = "";
      choice[1]();
    };

    choicesEl.appendChild(btn);
  });
}