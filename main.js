document.querySelector(".control-buttons span").onclick = function(){

    let yourName = prompt("Whats Your Name?");

    if(yourName == null || yourName == ""){
        
        document.querySelector(".name span").innerHTML = 'Unknown';
    }else{
        document.querySelector(".name span").innerHTML = yourName;
    }

    document.querySelector(".control-buttons").remove();
};

let duration = 1000;

let blocksContainer = document.querySelector(".memory-game-blocks");
let blocks = Array.from(blocksContainer.children);


let orderRange = Array.from(Array(blocks.length).keys());

shuffle(orderRange);

blocks.forEach((block, index) => {
    block.style.order = orderRange[index];

    block.addEventListener('click', function(){
        flipBlock(block);
    });

});

function flipBlock(selectedBlock){
    selectedBlock.classList.add('is-flipped');

    let allFlippedBlocks = blocks.filter(flippedBlock => flippedBlock.classList.contains('is-flipped'));


    if(allFlippedBlocks.length === 2){
        
        stopClicking();

        checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1])
    }
}

function stopClicking(){
    blocksContainer.classList.add('no-clicking');

    setTimeout(() => {
        blocksContainer.classList.remove('no-clicking');
    }, duration);
}

function checkMatchedBlocks(firstBlock, secondBlock) {
    let triesElement = document.querySelector('.tries span');

    if (firstBlock.dataset.lang === secondBlock.dataset.lang){

        firstBlock.classList.remove('is-flipped');
        secondBlock.classList.remove('is-flipped');

        firstBlock.classList.add('has-match');
        secondBlock.classList.add('has-match');
        document.getElementById('success').play();

        checkWin();
    }else{
        triesElement.innerHTML = parseInt(triesElement.innerHTML) +1 ;

        setTimeout( () => {
            firstBlock.classList.remove('is-flipped');
            secondBlock.classList.remove('is-flipped');
        }, duration);

        document.getElementById('fail').play();
    }
}

function checkWin () {
    let matchedBlocks = blocks.filter(block => block.classList.contains('has-match'));

    if (matchedBlocks.length === blocks.length) {
        let playerName = document.querySelector('.name span').innerHTML;
        let tries = document.querySelector('.tries span').innerHTML;

        setTimeout( () => {
            let message = `congratulations ${playerName}! 🎉\n You won the game with ${tries} wrong tries! `;

            let winOverlay = document.createElement('div');
            winOverlay.className = 'control-buttons';

            winOverlay.innerHTML = `
            <span style="background-color: #4CAF50;">
               🎉 Congratulations ${playerName}! 🎉 <br>
               You completed the game with ${tries} wrong tries! 

               <span style = "font-size:20px; position:absolute; left:200px; top:180px;" onclick="location.reload();" >Play Again ? </span>
            </span>
            `;

            document.body.appendChild(winOverlay);
            

        }, 500)
    }
}

function shuffle(array) {
    let current = array.length,
        temp,
        random;

    while (current > 0) {

        random = Math.floor(Math.random() * current);
        current--;

        temp = array[current];

        array[current] = array[random];

        array[random] = temp;
    }
    return array;
}
