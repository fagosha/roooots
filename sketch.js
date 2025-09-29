let branches = [];

function setup() {
  createCanvas(800, 600);
  background(240);
  stroke(40);
  strokeWeight(2);

  // add the first trunk
  branches.push(new Branch(width/2, height, -PI/2, 200, 0));
}

function draw() {
  for (let i = branches.length - 1; i >= 0; i--) {
    let b = branches[i];
    b.update();
    b.show();

    // when finished, spawn children once
    if (b.finished && !b.branched) {
      b.branch();
      b.branched = true;
    }
  }
}

// A simple growing branch
class Branch {
  constructor(x, y, angle, length, depth) {
    this.start = createVector(x, y);
    this.angle = angle;
    this.fullLength = length;
    this.currentLength = 0;
    this.speed = 2; // pixels per frame
    this.depth = depth;
    this.finished = false;
    this.branched = false;
  }

  update() {
    if (!this.finished) {
      this.currentLength += this.speed;
      if (this.currentLength >= this.fullLength) {
        this.currentLength = this.fullLength;
        this.finished = true;
      }
    }
  }

  show() {
    let endX = this.start.x + cos(this.angle) * this.currentLength;
    let endY = this.start.y + sin(this.angle) * this.currentLength;
    line(this.start.x, this.start.y, endX, endY);
  }

  branch() {
    if (this.depth < 8) { // max depth
      let endX = this.start.x + cos(this.angle) * this.fullLength;
      let endY = this.start.y + sin(this.angle) * this.fullLength;
      let newLen = this.fullLength * 0.67;

      // two children at +/- PI/6
      branches.push(new Branch(endX, endY, this.angle - PI/6, newLen, this.depth+1));
      branches.push(new Branch(endX, endY, this.angle + PI/6, newLen, this.depth+1));
    }
  }
}

