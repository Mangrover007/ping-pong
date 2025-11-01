var root = document.getElementById("root");
var score = 0;
var ballElement = null;
var platformElement = null;
var height = window.innerHeight;
var width = window.innerWidth;
var Ball = /** @class */ (function () {
    function Ball(radius, color, position, velocity) {
        this.color = color;
        this.radius = radius;
        this.position = position;
        this.velocity = velocity;
    }
    return Ball;
}());
var platformPosition = {
    x: 0,
    y: height - 200
};
var Platform = /** @class */ (function () {
    function Platform(position) {
        this.width = 200;
        this.height = 10;
        this.position = position;
    }
    return Platform;
}());
var clicking = false;
var originalClientX;
document.addEventListener("mousemove", function (e) {
    if (clicking) {
        var clientX = e.clientX;
        var deltaX = clientX - originalClientX;
        platformPosition.x += deltaX;
        originalClientX = clientX;
        platformPosition.x = Math.max(0, Math.min(platformPosition.x, width - platformProp.width));
        console.log();
    }
});
document.addEventListener("mouseup", function () {
    clicking = false;
});
var platformProp = new Platform(platformPosition);
function renderPlatform(platformPosition) {
    var platform = document.createElement("div");
    platform.style.position = "absolute";
    platform.style.height = "".concat(platformProp.height, "px");
    platform.style.width = "".concat(platformProp.width, "px");
    platform.style.top = "".concat(platformPosition.y, "px");
    platform.style.left = "".concat(platformPosition.x, "px");
    platform.style.backgroundColor = "black";
    platform.addEventListener("mousedown", function (e) {
        clicking = true;
        originalClientX = e.clientX;
    });
    root === null || root === void 0 ? void 0 : root.appendChild(platform);
    return platform;
}
function renderBall(ballProp) {
    var ball = document.createElement("div");
    ball.style.height = "".concat(ballProp.radius, "rem");
    ball.style.width = "".concat(ballProp.radius, "rem");
    ball.style.backgroundColor = ballProp.color;
    ball.style.borderRadius = "50%";
    ball.style.position = "absolute";
    ball.style.top = "".concat(ballProp.position.y, "px");
    ball.style.left = "".concat(ballProp.position.x, "px");
    root === null || root === void 0 ? void 0 : root.appendChild(ball);
    return ball;
}
var position = {
    // x: Math.random() * (width - 5*16),
    // y: Math.random() * (height - 5*16)
    x: 500,
    y: 500
};
var speed = {
    x: 10,
    y: 10
};
var direction = {
    x: Math.random() < 0.5 ? "pos" : "neg",
    y: Math.random() < 0.5 ? "pos" : "neg"
};
var ballProp = new Ball(5, "red", position, speed);
ballElement = renderBall(ballProp);
platformElement = renderPlatform(platformPosition);
function updateFrame() {
    if (position.x + ballProp.radius * 16 >= width) {
        direction.x = "neg";
    }
    if (position.x <= 0) {
        direction.x = "pos";
    }
    if (position.y + ballProp.radius * 16 >= platformPosition.y) {
        if (position.x + ballProp.radius * 8 >= platformPosition.x &&
            position.x + ballProp.radius * 8 <= platformPosition.x + platformProp.width) {
            direction.y = "neg"; // Bounce upward
            score++;
        }
    }
    if (position.y + ballProp.radius * 16 >= height) {
        console.log("YOU LOSE THE GAME");
        clearInterval(interval);
        var scoreDiv = document.createElement("div");
        scoreDiv.innerText = "Final Score - ".concat(score);
        root === null || root === void 0 ? void 0 : root.appendChild(scoreDiv);
    }
    if (position.y <= 0) {
        direction.y = "pos";
    }
    if (direction.x === "pos" && direction.y === "pos") {
        position.x += speed.x;
        position.y += speed.y;
    }
    else if (direction.x === "pos" && direction.y === "neg") {
        position.x += speed.x;
        position.y -= speed.y;
    }
    else if (direction.x === "neg" && direction.y === "pos") {
        position.x -= speed.x;
        position.y += speed.y;
    }
    else if (direction.x === "neg" && direction.y === "neg") {
        position.x -= speed.x;
        position.y -= speed.y;
    }
    if (!ballElement)
        return;
    ballElement.style.top = "".concat(position.y, "px");
    ballElement.style.left = "".concat(position.x, "px");
    if (!platformElement)
        return;
    platformElement.style.top = "".concat(platformPosition.y, "px");
    platformElement.style.left = "".concat(platformPosition.x, "px");
}
var interval = setInterval(function () {
    updateFrame();
}, 1000 * (1 / 144));
