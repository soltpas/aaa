let m = 1;
let x = 250;
let y = 250;
let a = 1;
let b = 1;
let c = 1;
let d;
let e; 
let f;
let mo = 0;

function setup() {
    createCanvas(500, 500);
}

function draw() {
    background(220,90);
    circle(x,y,100);
    fill(a,b,c);
    d = floor(random(0,10));
    e = floor(random(0,10));
    f = floor(random(0,10));
    if (mo == 0){
      a = a + d;
      b = b + e;
      c = c + f;
    }
    if (mo == 1){
      a = a - d;
      b = b - e;
      c = c - f;

    }
    if (a > 300 || b > 300 || c > 300){
        mo = 1 
    }
    if (a <= 0){
        a = 0
        b = 0
        c = 0
        mo = 0
    }
    noStroke();
    if (m == 0){
        x = mouseX;
        y = mouseY;
    }
}

function keyPressed() {
    if (key == "a"){
        m = 1;
    }
    if (key == "s"){
        m = 0
    }
}