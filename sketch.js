const r = require("raylib");
const g = require("./geometry");

const setup = () => {
    const world = {
        windowWidth: 900,
        windowHeight: 900,
        depth: 18,
        origin: {},
        length: 200,
        minScale: 0.1,
        scale: 1,
        maxScale: 100,
    };

    world.origin.x = world.windowWidth / 2 - world.length / 2;
    world.origin.y = world.windowHeight / 2;

    world.turnAngles = generateTurnArray(world.depth);
    world.length = world.length * (1 / 2 ** 0.5) ** world.depth;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.windowWidth, world.windowHeight, "DRAGON CURVE");
    r.SetTargetFPS(60);

    return world;
};

const isRunning = () => {
    return !r.WindowShouldClose();
};

const generateTurnArray = (depth) => {
    let turnArray = [0];

    for (let i = 0; i < depth; i++) {
        const nextTurnArray = [];
        let leftAngle = 45;
        let rightAngle = -45;

        for (let j = 0; j < turnArray.length; j++) {
            nextTurnArray.push(turnArray[j] + leftAngle);
            nextTurnArray.push(turnArray[j] + rightAngle);
            leftAngle = -leftAngle;
            rightAngle = -rightAngle;
        }
        turnArray = nextTurnArray;
    }

    return turnArray;
};

const detectZoom = (world) => {
    const wheel = r.GetMouseWheelMove();
    if (wheel === 0) return;

    const mouse = {
        x: r.GetMouseX(),
        y: r.GetMouseY(),
    };

    const oldScale = world.scale;
    const zoomFactor = Math.pow(1.1, wheel);

    const newScale = Math.max(
        world.minScale,
        Math.min(world.maxScale, oldScale * zoomFactor),
    );

    const scaleRatio = newScale / oldScale;

    world.origin = {
        x: mouse.x - (mouse.x - world.origin.x) * scaleRatio,
        y: mouse.y - (mouse.y - world.origin.y) * scaleRatio,
    };

    world.scale = newScale;
};

const drawDragonCurve = (world) => {
    let start = world.origin;
    const segmentLength = world.length * world.scale;

    for (let angle of world.turnAngles) {
        const end = {
            x: start.x + segmentLength * Math.cos(g.toRadians(angle)),
            y: start.y + segmentLength * Math.sin(g.toRadians(angle)),
        };

        r.DrawLineEx(start, end, 3, r.WHITE);
        start = end;
    }
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawDragonCurve(world);
    detectZoom(world);

    r.EndDrawing();
};

const update = (world) => {};

const tearDown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
