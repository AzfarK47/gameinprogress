const player = {
    pos: { x: 0, y: 0 },
    vel: { x: 0, y: 0 },
    width: 10,
    height: 10,
    gamemode: 0,
}

const gamemodeNames = ["red", "orange", "yellow", "green", "blue", "purple"];
const gamemodes = [
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#ff0000");
        player.pos.x += player.vel.x;
        player.pos.y += player.vel.y;
        player.vel.x *= 0.8;
        player.vel.y *= 0.8;
    },
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#ff9900");
        player.pos.x += player.vel.x;
        player.pos.y += player.vel.y;
        player.vel.x *= 0.8;
        if (player.pos.y - player.width / 2 > 0) player.vel.y -= 0.4;
        else player.vel.y = 0;
    },
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#ffff00");
    },
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#00ff00");
        player.pos.x += player.vel.x;
        player.pos.y += player.vel.y;
        player.vel.x *= 0.8;
        player.vel.y *= 0.8;
    },
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#0000ff");
        player.pos.x += player.vel.x;
        player.pos.y += player.vel.y;
        player.vel.x *= 0.8;
        if (player.pos.y - player.width / 2 > 0) player.vel.y -= 0.4;
        else player.vel.y = 0;
    },
    () => {
        drawRect(player.pos.x, player.pos.y, player.width, player.height, "#9900ff");
    }
];
let enterPressed = false;

function keepInBounds(entity) {
    if (entity.pos.x - entity.width / 2 < 0) {
        entity.pos.x = entity.width / 2;
    } else if (entity.pos.x + entity.width / 2 > canvasWidth) {
        entity.pos.x = canvasWidth - entity.width / 2;
    }
    if (entity.pos.y - entity.height / 2 < 0) {
        entity.pos.y = entity.height / 2;
    } else if (entity.pos.y + entity.height / 2 > canvasHeight) {
        entity.pos.y = canvasHeight - entity.height / 2;
    }
}

function changeGameMode() {
    if (keys["Enter"] && !enterPressed) {
        enterPressed = true;
        player.gamemode += 1;
    }
    if (player.gamemode > 5) {
        player.gamemode = 0;
    }
    if (!keys["Enter"]) {
        enterPressed = false;
    }

    gamemodes[player.gamemode]();
}

function update() {
    if (keys["s"] || keys["ArrowDown"]) {
        if (player.gamemode == 1) {
        }
        else {
            player.vel.y -= 1;
        }
    }
    if (keys["w"] || keys["ArrowUp"]) {
        if (player.gamemode == 4) {
            if (player.pos.y - player.width / 2 == 0) player.vel.y += 10;
        } else {
            player.vel.y += 1;
        }
    }
    if (keys["d"] || keys["ArrowRight"]) {
        player.vel.x += 1;
    }
    if (keys["a"] || keys["ArrowLeft"]) {
        player.vel.x -= 1;
    }


    clear("#000000");
    changeGameMode();
    keepInBounds(player);
}

const gameLoop = new GameLoop(update);