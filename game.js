const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const strawberry = new Image();
strawberry.src = "assets/strawberry.png";
const walkImage = new Image();
walkImage.src = "assets/strawberry-walk.png";
const danceImage = new Image();
danceImage.src = "assets/strawberry-dance.png";
const berryImage = new Image();
berryImage.src = "assets/berry.png";
const tulip = new Image();
tulip.src = "assets/tulip.png";
let x = 100;
let y = 300;
let velocityY = 0;
let gravity = 0.32;
let moveRight = false;
let moveLeft = false;
let speed = 6;
let facingRight = true;
let walkTime = 0;
let bounce = 0;
let walkFrame = 0;
let frameTimer = 0;
let stretchX = 1;
let stretchY = 1;
let idleTime = 0;
let cloudX = 100;
let cloudX2 = 550;
let landingTimer = 0;
let wasInAir = false;
let score = 0;

const berry = {
    x: 320,
    y: 180,
    collected: false
};
const berry2 = {
    x: 520,
    y: 100,
    collected: false
};
const berry3 = {
    x: 700,
    y: 30,
    collected: false
};
const platform = {
    x: 295,
    y: 325,
    width: 90
};
const platform2 = {
    x: 495,
    y: 245,
    width: 90
};
const platform3 = {
    x: 675,
    y: 165,
    width: 90
};
strawberry.onload = function() {
    const platform3 = {
    x: 675,
    y: 165,
    width: 90
};
    ctx.drawImage(strawberry, x, y, 80, 100);
};
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const jumpBtn = document.getElementById("jumpBtn");

leftBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    leftBtn.setPointerCapture(e.pointerId);
    moveLeft = true;
});

rightBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    rightBtn.setPointerCapture(e.pointerId);
    moveRight = true;
});

["pointerup", "pointercancel", "lostpointercapture"].forEach(type => {
    leftBtn.addEventListener(type, () => {
        moveLeft = false;
    });

    rightBtn.addEventListener(type, () => {
        moveRight = false;
    });
});

jumpBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (velocityY === 0) {
        velocityY = -8.5;
    }
});
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
       moveRight = true;
    }

    if (event.key === "ArrowLeft") {
       	moveLeft = true;
    }
if (event.code === "Space" && velocityY === 0) {
    velocityY = -8.5;
}
    ctx.clearRect(0, 0, 800, 450);
   
    ctx.drawImage(strawberry, x, y, 80, 100);

});

document.addEventListener("keyup", function(event) {
    if (event.key === "ArrowRight") {
        moveRight = false;
    }

    if (event.key === "ArrowLeft") {
        moveLeft = false;
    }
});
function update() {
    if ((moveRight || moveLeft) && velocityY === 0) {
    walkTime = walkTime + 0.2;
    frameTimer++;

if (frameTimer >= 8) {
    walkFrame = (walkFrame + 1) % 4;
    frameTimer = 0;
}
    bounce = Math.abs(Math.sin(walkTime)) * 5;
} else {
    bounce = 0;
}
  if (moveRight) {
    x = x + speed;
    facingRight = true;
}

if (moveLeft) {
    x = x - speed;
    facingRight = false;
}
    velocityY = velocityY + gravity;
    y = y + velocityY;
    if (
    velocityY > 0 &&
    x + 80 > platform.x &&
    x < platform.x + platform.width &&
    y + 100 >= platform.y &&
    y + 100 - velocityY <= platform.y
) {
    y = platform.y - 100;
    velocityY = 0;
}

if (
    velocityY > 0 &&
    x + 80 > platform2.x &&
    x < platform2.x + platform2.width &&
    y + 100 >= platform2.y &&
    y + 100 - velocityY <= platform2.y
) {
    y = platform2.y - 100;
    velocityY = 0;
}
if (
    velocityY > 0 &&
    x + 80 > platform3.x &&
    x < platform3.x + platform3.width &&
    y + 100 >= platform3.y &&
    y + 100 - velocityY <= platform3.y
) {
    y = platform3.y - 100;
    velocityY = 0;
}

    if (y >= 300) {
        y = 300;
        velocityY = 0;
    }
if (
    !berry.collected &&
    x + 80 > berry.x &&
    x < berry.x + 40 &&
    y + 100 > berry.y &&
    y < berry.y + 40
) {
    berry.collected = true;
    score = score + 1;
}
if (
    !berry2.collected &&
    x + 80 > berry2.x &&
    x < berry2.x + 40 &&
    y + 100 > berry2.y &&
    y < berry2.y + 40
) {
    berry2.collected = true;
    score = score + 1;
}
if (
    !berry3.collected &&
    x + 80 > berry3.x &&
    x < berry3.x + 40 &&
    y + 100 > berry3.y &&
    y < berry3.y + 40
) {
    berry3.collected = true;
    score = score + 1;
}
    ctx.clearRect(0, 0, 800, 450);
    const sky = ctx.createLinearGradient(0, 0, 0, 400);

sky.addColorStop(0, "#c9e7ff");
sky.addColorStop(0.5, "#ffe4ef");
sky.addColorStop(1, "#fff5d6");

ctx.fillStyle = sky;
ctx.fillRect(0, 0, 800, 400);

cloudX += 0.3;
cloudX2 += 0.2;

if (cloudX > 850) cloudX = -120;
if (cloudX2 > 850) cloudX2 = -120;

ctx.fillStyle = "rgba(255, 255, 255, 0.85)";

ctx.beginPath();
ctx.arc(cloudX, 80, 25, 0, Math.PI * 2);
ctx.arc(cloudX + 30, 65, 35, 0, Math.PI * 2);
ctx.arc(cloudX + 65, 80, 25, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(cloudX2, 65, 25, 0, Math.PI * 2);
ctx.arc(cloudX2 + 30, 50, 35, 0, Math.PI * 2);
ctx.arc(cloudX2 + 65, 65, 25, 0, Math.PI * 2);
ctx.fill();
  // Background hills
ctx.fillStyle = "#dce8c9";

ctx.beginPath();
ctx.moveTo(0, 400);
ctx.quadraticCurveTo(100, 180, 280, 400);
ctx.quadraticCurveTo(440, 130, 620, 400);
ctx.quadraticCurveTo(730, 210, 800, 320);
ctx.lineTo(800, 400);
ctx.closePath();
ctx.fill();

// Front hills
ctx.fillStyle = "#c3dfb5";

ctx.beginPath();
ctx.moveTo(0, 400);
ctx.quadraticCurveTo(180, 260, 360, 400);
ctx.quadraticCurveTo(580, 240, 800, 400);
ctx.closePath();
ctx.fill();
const grass = ctx.createLinearGradient(0, 400, 0, 450);

grass.addColorStop(0, "#c4e8a5");
grass.addColorStop(0.5, "#a8d5a2");
grass.addColorStop(1, "#79b981");

ctx.fillStyle = grass;
ctx.fillRect(0, 400, 800, 50);
ctx.fillStyle = "#8bc77c";

for (let i = 0; i < 800; i += 20) {
    ctx.beginPath();
    ctx.moveTo(i, 405);
    ctx.quadraticCurveTo(i - 8, 390, i - 5, 386);
    ctx.quadraticCurveTo(i + 2, 391, i + 3, 405);
    ctx.quadraticCurveTo(i + 7, 389, i + 12, 388);
    ctx.quadraticCurveTo(i + 13, 398, i + 8, 405);
    ctx.closePath();
    ctx.fill();
}
for (let i = 30; i < 800; i += 65) {
    let flowerY = 420 + Math.sin(i) * 8;

    ctx.fillStyle = "#659e68";
    ctx.fillRect(i - 1, flowerY, 2, 12);

    ctx.fillStyle = i % 2 === 0 ? "#f7a9c5" : "#fffaf0";

    for (let p = 0; p < 5; p++) {
        let angle = p * Math.PI * 2 / 5;

        ctx.beginPath();
        ctx.arc(
            i + Math.cos(angle) * 5,
            flowerY + Math.sin(angle) * 5,
            4, 0, Math.PI * 2
        );
        ctx.fill();
    }

    ctx.fillStyle = "#f6d36b";
    ctx.beginPath();
    ctx.arc(i, flowerY, 3, 0, Math.PI * 2);
    ctx.fill();
}
if (tulip.complete && tulip.naturalWidth > 0) {
    ctx.drawImage(tulip, 250, 295, 180, 140);
    ctx.drawImage(tulip, 450, 215, 180, 140);
    ctx.drawImage(tulip, 630, 135, 180, 140);
}
if (!berry.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry.x, berry.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (!berry2.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry2.x, berry2.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (!berry3.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry3.x, berry3.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (wasInAir && velocityY === 0) {
    landingTimer = 8;
}

wasInAir = velocityY !== 0;
if (velocityY < 0) {
    stretchX = 0.9;
    stretchY = 1.1;
} else if (velocityY > 0) {
    stretchX = 1.05;
    stretchY = 0.95;
} else {
    idleTime += 0.05;
    stretchX = 1;
    stretchY = 1;

    if (!moveRight && !moveLeft) {
        stretchY = 1 + Math.sin(idleTime) * 0.025;
    }
}
if (landingTimer > 0 && velocityY === 0) {
    stretchX = 1 + landingTimer * 0.015;
    stretchY = 1 - landingTimer * 0.015;
    landingTimer--;
}
ctx.save();

ctx.translate(x + (facingRight ? 0 : 80), y - bounce);

if (!facingRight) {
    ctx.scale(-1, 1);
}

if ((moveRight || moveLeft) && velocityY === 0 &&
    walkImage.complete && walkImage.naturalWidth > 0) {

    const frameWidth = walkImage.width / 4;
    const frameHeight = walkImage.height;

    ctx.drawImage(
        walkImage,
        walkFrame * frameWidth, 0,
        frameWidth, frameHeight,
        0, 0, 80, 100
    );

} else {
    ctx.drawImage(strawberry, -10, 0, 100, 100);
}

ctx.restore();
if (score === 3) {
    const time = performance.now();

    ctx.fillStyle = "rgba(255, 230, 240, 0.95)";
    ctx.fillRect(0, 0, 800, 450);

    ctx.textAlign = "center";
    ctx.fillStyle = "#d94f70";
    ctx.font = "bold 42px Arial";
    ctx.fillText("Level Complete!", 400, 75);

    ctx.font = "22px Arial";
    ctx.fillText("You collected all the strawberries!", 400, 115);

    if (danceImage.complete && danceImage.naturalWidth > 0) {
        const frame = Math.floor(time / 130) % 8;
        const fw = danceImage.width / 8;
        const fh = danceImage.height;

        const danceX = 400 + Math.sin(time / 600) * 85;

       ctx.drawImage(
    danceImage,
    frame * fw + 8, fh * 0.26, fw - 16, fh * 0.45,
    danceX - 65, 155, 130, 220
);
    }

    ctx.fillStyle = "#d94f70";
    ctx.font = "italic 22px Arial";
    ctx.fillText("You made the garden bloom!", 400, 410);

    ctx.textAlign = "left";
}
    requestAnimationFrame(update);
    ctx.fillStyle = "#fff0f5";
ctx.fillRect(15, 15, 150, 45);

ctx.drawImage(berryImage, 20, 20, 35, 35);

ctx.font = "bold 22px Arial";
ctx.fillStyle = "#d94f70";
ctx.fillText("Score: " + score, 60, 45);
}
update();