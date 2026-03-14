const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const rows = 30;
const cols = 30;
const cellSize = 20;

let grid = [];
let start = {x:0,y:0};
let end = {x:cols-1,y:rows-1};

// Generate maze that always has a path
function generateMaze(){

let pathFound = false;

while(!pathFound){

grid = [];

for(let y=0;y<rows;y++){
let row=[];
for(let x=0;x<cols;x++){

if(Math.random() < 0.25)
row.push(1); // wall
else
row.push(0); // path

}
grid.push(row);
}

grid[start.y][start.x] = 0;
grid[end.y][end.x] = 0;

pathFound = checkPath();

}

drawMaze();
}

// Check if start can reach end
function checkPath(){

let visited = new Set();
let stack = [start];

while(stack.length){

let current = stack.pop();
let key = current.x + "," + current.y;

if(visited.has(key)) continue;
visited.add(key);

if(current.x == end.x && current.y == end.y)
return true;

let dirs=[[1,0],[-1,0],[0,1],[0,-1]];

for(let d of dirs){

let nx=current.x+d[0];
let ny=current.y+d[1];

if(nx<0||ny<0||nx>=cols||ny>=rows) continue;
if(grid[ny][nx]==1) continue;

stack.push({x:nx,y:ny});
}

}

return false;
}

// Draw maze
function drawMaze(){

for(let y=0;y<rows;y++){
for(let x=0;x<cols;x++){

if(grid[y][x]==1)
ctx.fillStyle="white";
else
ctx.fillStyle="black";

ctx.fillRect(x*cellSize,y*cellSize,cellSize,cellSize);
}
}

ctx.fillStyle="green";
ctx.fillRect(start.x*cellSize,start.y*cellSize,cellSize,cellSize);

ctx.fillStyle="red";
ctx.fillRect(end.x*cellSize,end.y*cellSize,cellSize,cellSize);

}

// Heuristic for A*
function heuristic(a,b){
return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
}

// Solve maze with A*
function solveMaze(){

let openSet=[start];
let cameFrom={};
let gScore={};
let fScore={};

function key(n){ return n.x+","+n.y }

gScore[key(start)] = 0;
fScore[key(start)] = heuristic(start,end);

while(openSet.length>0){

openSet.sort((a,b)=>fScore[key(a)]-fScore[key(b)]);
let current=openSet.shift();

if(current.x==end.x && current.y==end.y){
reconstruct(cameFrom,current);
return;
}

let dirs=[[1,0],[-1,0],[0,1],[0,-1]];

for(let d of dirs){

let nx=current.x+d[0];
let ny=current.y+d[1];

if(nx<0||ny<0||nx>=cols||ny>=rows) continue;
if(grid[ny][nx]==1) continue;

let neighbor={x:nx,y:ny};

let temp = gScore[key(current)] + 1;

if(gScore[key(neighbor)]==undefined || temp < gScore[key(neighbor)]){

cameFrom[key(neighbor)] = current;
gScore[key(neighbor)] = temp;
fScore[key(neighbor)] = temp + heuristic(neighbor,end);

if(!openSet.find(n=>n.x==nx && n.y==ny))
openSet.push(neighbor);

}

}

}

alert("No path found");
}

// Draw final path
function reconstruct(cameFrom,current){

while(cameFrom[current.x+","+current.y]){

ctx.fillStyle="blue";
ctx.fillRect(current.x*cellSize,current.y*cellSize,cellSize,cellSize);

current=cameFrom[current.x+","+current.y];

}

}