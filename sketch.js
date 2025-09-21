function setup() {
  createCanvas(600, 400);
}

let x=100;
let y=100;
let dx= 4;
let dy= 4;


function draw() {
  background(37, 37, 38);
    noStroke()
  fill (frameCount % 400, 90, 200)
  ellipse(x,y,45,45)
  
  x= x+dx
  y= y+dy
  if (x > width || x < 0) {
    dx = dx * -1
  }
  if ( y > height || y < 0){
    dy = dy * -1;
  }
}