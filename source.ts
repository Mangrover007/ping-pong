const root = document.getElementById("root");

let score = 0;

let ballElement: HTMLDivElement | null = null;
let platformElement: HTMLDivElement | null = null;
const height = window.innerHeight
const width = window.innerWidth

type cords = {
    x: number,
    y: number
}

type velocity = {
    x: number,
    y: number
}

class Ball {
    radius: number
    color: string

    position: cords
    velocity: velocity

    constructor(radius: number, color: string, position: cords, velocity: velocity) {
        this.color = color
        this.radius = radius
        this.position = position
        this.velocity = velocity
    }
}


const platformPosition: cords = {
    x: 0,
    y: height-200
}

class Platform {
    position: cords
    width: number = 200
    height: number = 10
    constructor(position: cords) {
        this.position = position
    }
}


let clicking: boolean = false
let originalClientX: number

document.addEventListener("mousemove", (e) => {
    if (clicking) {
        const clientX: number = e.clientX;
        const deltaX = clientX - originalClientX;
        platformPosition.x += deltaX;
        originalClientX = clientX;
        platformPosition.x = Math.max(0, Math.min(platformPosition.x, width - platformProp.width));

        console.log()
    }
});


document.addEventListener("mouseup", () => {
    clicking = false;
})

const platformProp = new Platform(platformPosition)

function renderPlatform(platformPosition: cords) {
    const platform = document.createElement("div");
    platform.style.position = "absolute"
    platform.style.height = `${platformProp.height}px`
    platform.style.width = `${platformProp.width}px`
    platform.style.top = `${platformPosition.y}px`
    platform.style.left = `${platformPosition.x}px`
    platform.style.backgroundColor = "black"

    platform.addEventListener("mousedown", (e) => {
        clicking = true;
        originalClientX = e.clientX
    })

    root?.appendChild(platform);
    return platform
}

function renderBall(ballProp: Ball) {
    const ball = document.createElement("div");
    ball.style.height = `${ballProp.radius}rem`
    ball.style.width = `${ballProp.radius}rem`
    ball.style.backgroundColor = ballProp.color
    ball.style.borderRadius = `50%`
    ball.style.position = "absolute"
    ball.style.top = `${ballProp.position.y}px`
    ball.style.left = `${ballProp.position.x}px`
    root?.appendChild(ball);
    return ball
}

const position: cords = {
    // x: Math.random() * (width - 5*16),
    // y: Math.random() * (height - 5*16)
    x: 500,
    y: 500
}
const speed: velocity = {
    x: 10,
    y: 10
}

const direction = {
    x: Math.random() < 0.5 ? "pos" : "neg",
    y: Math.random() < 0.5 ? "pos" : "neg"
};


const ballProp = new Ball(5, "red", position, speed);
ballElement = renderBall(ballProp);
platformElement = renderPlatform(platformPosition)

function updateFrame() {
    if (position.x + ballProp.radius*16 >= width) {
        direction.x = "neg"
    }

    if (position.x <= 0) {
        direction.x = "pos"
    }

    if (position.y + ballProp.radius * 16 >= platformPosition.y) {
        if (
            position.x + ballProp.radius * 8 >= platformPosition.x &&
            position.x + ballProp.radius * 8 <= platformPosition.x + platformProp.width
        ) {
            direction.y = "neg"; // Bounce upward
            score++;
        }
    }

    if (position.y + ballProp.radius*16 >= height) {
        console.log("YOU LOSE THE GAME");
        clearInterval(interval);
        const scoreDiv = document.createElement("div");
        scoreDiv.innerText = `Final Score - ${score}`;
        root?.appendChild(scoreDiv);
    }
    
    if (position.y <= 0) {
        direction.y = "pos"
    }

    if (direction.x === "pos" && direction.y === "pos") {
        position.x += speed.x
        position.y += speed.y
    }
    else if (direction.x === "pos" && direction.y === "neg") {
        position.x += speed.x
        position.y -= speed.y
    }
    else if (direction.x === "neg" && direction.y === "pos") {
        position.x -= speed.x
        position.y += speed.y
    }
    else if (direction.x === "neg" && direction.y === "neg") {
        position.x -= speed.x
        position.y -= speed.y
    }

    if (!ballElement) return

    ballElement.style.top = `${position.y}px`;
    ballElement.style.left = `${position.x}px`;

    if (!platformElement) return

    platformElement.style.top = `${platformPosition.y}px`;
    platformElement.style.left = `${platformPosition.x}px`;
}


const interval = setInterval(() => {
    updateFrame()
}, 1000*(1/144));
