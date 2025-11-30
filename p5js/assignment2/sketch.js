function setup() {
  createCanvas(600, 400);
  background(220);
}

function draw() {
  background(150, 200, 200);

  
  let skin = color(255, 220, 180);

  
  fill(20);
  noStroke();
  ellipse(300, 130, 200, 140);
  rect(200, 120, 200, 250);


  
  fill(skin);
  rect(270, 280, 60, 80, 15);


  
  fill(skin);
  ellipse(300, 200, 160, 210);

  
  fill(skin);
  ellipse(220, 200, 28, 45);
  ellipse(380, 200, 28, 45);

  
  fill(255, 100, 150);
  let cx = 220, cy = 215;
  ellipse(cx, cy, 10);
  ellipse(cx+7, cy, 7);
  ellipse(cx-7, cy, 7);
  ellipse(cx, cy+7, 7);
  ellipse(cx, cy-7, 7);

  
  fill(255);
  ellipse(270, 190, 45, 22);
  ellipse(330, 190, 45, 22);
  fill(0);
  ellipse(270, 190, 15, 15);
  ellipse(330, 190, 15, 15);

  
  stroke(0);
  strokeWeight(2.5);
  noFill();
  arc(270, 190, 45, 22, PI, TWO_PI);
  arc(330, 190, 45, 22, PI, TWO_PI);

  
  stroke(40, 20, 10);
  strokeWeight(3);
  noFill();
  arc(270, 175, 45, 18, PI, 0.1);
  arc(330, 175, 45, 18, PI, 0.1);

  
  noStroke();
  fill(0);
  ellipse(260, 162, 5, 5);

  
  fill(240, 180, 160);
  triangle(295, 210, 305, 210, 300, 225);

  
  stroke(180, 50, 80);
  strokeWeight(3);
  noFill();
  arc(300, 250, 50, 20, 0, PI);
  arc(300, 250, 55, 25, 0, PI);

  
  noStroke();
  fill(255, 150, 180, 120);
  ellipse(260, 220, 40, 20);
  ellipse(340, 220, 40, 20);

  fill(100, 150, 200);
  rect(210, 330, 180, 80, 20, 20, 0, 0);
  arc(300, 330, 80, 40, PI, 0, CHORD);


  noLoop();
}
