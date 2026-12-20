const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const strawberry = new Image();
strawberry.src = "assets/strawberry.png";
const berryImage = new Image();
berryImage.src = "assets/berry.png";
const tulip = new Image();
tulip.src = "assets/tulip.png";
let x = 100;
let y = 300;
let velocityY = 0;
let gravity = 0.5;
let moveRight = false;
let moveLeft = false;
let speed = 4;
let facingRight = true;
let walkTime = 0;
let bounce = 0;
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

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
       moveRight = true;
    }

    if (event.key === "ArrowLeft") {
       	moveLeft = true;
    }
if (event.code === "Space" && velocityY === 0) {
    velocityY = -15;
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
    ctx.fillStyle = "#a8d5a2";
ctx.fillRect(0, 400, 800, 50);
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
ctx.save();

if (facingRight) {
    ctx.drawImage(strawberry, x, y - bounce, 80, 100);
} else {
   ctx.translate(x + 80, y - bounce);
    ctx.scale(-1, 1);
    ctx.drawImage(strawberry, 0, 0, 80, 100);
}

ctx.restore();
if (score === 3) {
    ctx.fillStyle = "rgba(255, 230, 240, 0.95)";
    ctx.fillRect(0, 0, 800, 450);

    ctx.textAlign = "center";

    ctx.fillStyle = "#d94f70";
    ctx.font = "bold 45px Arial";
    ctx.fillText("Level Complete!", 400, 170);

    ctx.font = "25px Arial";
    ctx.fillText("You collected all the strawberries!", 400, 230);

    ctx.font = "40px Arial";
    ctx.fillText("🍓 🍓 🍓", 400, 290);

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