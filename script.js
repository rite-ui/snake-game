const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');


const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const TimeElement = document.querySelector('#time');



const boardHeight = 50
const boardWidth = 50

let highScore= localStorage.getItem('high-score')||0;

let score =0;
let time =`00-00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth/boardWidth);
const rows = Math.floor(board.clientHeight/boardHeight);

let intervalid = null;
let timerInterval = null;


let food = {x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols)};

const blocks= [];
let snake = [
{
    x:1 ,y:3
}

]

let direction = 'down';


// for(let i= 0;i< rows*cols; i++){
//     const block = document.createElement('div')
//     block.classList.add("block")
//     board.appendChild(block)
// }

for(let row = 0; row<rows;row++){
    for(let col = 0; col<cols; col++){
        const block = document.createElement('div')
        block.classList.add("block")
        board.appendChild(block)
        // block.innerText = `${row} ${col}`
        blocks[`${row}-${col}`] = block
    }
}

function render(){
      let head =null;
      blocks[`${food.x}-${food.y}`].classList.add('food')

    if(direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y -1}
    } else if(direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y +1}
    }
    else if (direction === 'down'){
        head = { x: snake [0].x +1, y: snake[0].y}
    }
    else if (direction === 'up'){
        head = { x: snake [0].x-1, y: snake[0].y}
    }

    // wall collision logic

    if(head.x <0 || head.y <0 || head.x >= rows || head.y >= cols){
        // alert('Game Over')
        clearInterval(intervalid)
        modal.style.display = 'flex';
        startGameModal.style.display = 'none';
        gameOverModal.style.display = 'flex';
        return;
    }

    //food consume logic

    if (head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = {x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols)};
        blocks[`${food.x}-${food.y}`].classList.add('food')
        snake.unshift(head)

        score +=10;
        scoreElement.innerText = score;
        if(score > highScore){
            highScore = score;
            localStorage.setItem('high-score', highScore.toString());
        }
        return;
    } 
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    snake.unshift(head)
    snake.pop();
    snake.forEach(segment =>{
        console.log(blocks[`${segment.x}-${segment.y}`].classList.add('fill'))
    })
}

//  intervalid = setInterval(()=>{
//     render();
// },400)

startButton.addEventListener('click',()=>{
    modal.style.display = 'none';
    intervalid = setInterval(()=>{
        render();
    },400)

    timerInterval = setInterval(()=>{
        let [min, sec] = time.split('-').map(Number);
        if(sec ===59){
            min +=1;
            sec =0;
        }else{
            sec +=1;
        }
        time = `${min}-${sec}`
        TimeElement.innerText = time;
    },1000)
})

restartButton.addEventListener('click', restartGame)

function restartGame(){
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    score =0;
    time =`00-00`;

    scoreElement.innerText = score;
    TimeElement.innerText = time;
    highScoreElement.innerText = highScore;


    modal.style.display = 'none';
    direction = 'down';
    snake = [{ x:1 ,y:3}];
    food = {x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols)};
    intervalid = setInterval(()=>{
        render();
    },400)
}


/*ArrowUp
script.js:64 ArrowDown
script.js:64 ArrowRight
script.js:64 ArrowLeft*/

addEventListener('keydown', (event)=>{
    if(event.key === 'ArrowUp'){
        direction = 'up'
    } else if(event.key === 'ArrowDown'){
        direction = 'down'
    } else if(event.key === 'ArrowRight'){
        direction = 'right'
    } else if(event.key === 'ArrowLeft'){
        direction = 'left'
    }
})