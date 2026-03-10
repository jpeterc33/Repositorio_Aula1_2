let img;
let particles = [];
let slider;
let fileInput;

function setup() {
  createCanvas(800, 600);

  slider = createSlider(2, 20, 8);
  slider.position(10, 10);

  fileInput = createFileInput(handleFile);
  fileInput.position(10, 40);
}

function draw() {
  background(20);

  if (img) {
    image(img, 0, 0, width, height);
  }

  for (let p of particles) {
    p.update();
    p.display();
  }
}

function mouseDragged() {
  if (img) {
    let c = img.get(mouseX * img.width / width, mouseY * img.height / height);
    let size = slider.value();
    particles.push(new Particle(mouseX, mouseY, c, size));
  }
}

function handleFile(file) {
  if (file.type === 'image') {
    img = loadImage(file.data);
    particles = [];
  }
}

class Particle {
  constructor(x, y, c, s) {
    this.x = x;
    this.y = y;
    this.c = c;
    this.size = s;
    this.vx = random(-1, 1);
    this.vy = random(-1, 1);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
  }

  display() {
    noStroke();
    fill(this.c);
    circle(this.x, this.y, this.size);
  }
}