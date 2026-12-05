let boardPositions = [];

function boardSetUp(){
  if(boardPositions.length !== 0){
    return;
  }
  let boardConditionEven = true;
  for(let yPos = 1; yPos <= 8; yPos++){
    const checkerBoard = document.querySelector(".checker-board");
    for(let xPos = 1; xPos <= 8; xPos++){
      const boardSection = document.createElement("button");
      boardSection.style.border="0.5px solid black";
      if(boardConditionEven){
        if(xPos % 2 === 0){
          boardSection.style.background="brown";
        }else{
          boardSection.style.background="white";
        }
  
        if(xPos % 8 === 0){
          boardConditionEven = false;
        }
      }else{
        if(xPos % 2 !== 0){
          boardSection.style.background="brown";
        }else{
          boardSection.style.background="white";
        }
  
        if(xPos % 8 === 0){
          boardConditionEven = true;
        }
      }
      checkerBoard.append(boardSection);
      if(boardSection.style.getPropertyValue("background") === "brown"){
        boardPositions.push(new position(xPos,yPos,true,boardSection));
      }else{
        boardPositions.push(new position(xPos,yPos,false,boardSection));
      }
    }
  }
  for(i in boardPositions){
    if((boardPositions[i].getYAxis() > 0 & boardPositions[i].getYAxis() < 4) & boardPositions[i].getValidCheckerPosition()){
      boardPositions[i].updatePositionOccupation();
      buttonSection = boardPositions[i].getButtonElement();
      buttonSection.append(createImage("redRegular"));
      redPlayer.addPosition(boardPositions[i]);
      redPlayer.setType("redRegular");
      boardPositions[i].setPlayer(redPlayer);
    }else if((boardPositions[i].getYAxis() > 5 & boardPositions[i].getYAxis() < 9) & boardPositions[i].getValidCheckerPosition()){
      boardPositions[i].updatePositionOccupation();
      buttonSection = boardPositions[i].getButtonElement();
      buttonSection.append(createImage("blackRegular"));
      blackPlayer.addPosition(boardPositions[i]);
      blackPlayer.setType("blackRegular");
      boardPositions[i].setPlayer(blackPlayer);
    }
    if(boardPositions[i].getValidCheckerPosition()){  
      addBoardFunctionaility(boardPositions[i]);
    }
  }

  //testing
  /*for(i in boardPositions){
    console.log(boardPositions[i])
  }*/ 
}

function resetBoard(){
  for(i in boardPositions){
    boardPositions[i].getButtonElement().remove();
  }
  boardPositions = [];
}

function createImage(unitType){
  const image = document.createElement("img");
  image.style.height="70px";
  image.style.width="70px";
  if(unitType === "redRegular"){
    image.src="https://oros6273.github.io/checkers/img/red-regular-cropped.png";
  }else if(unitType === "blackRegular"){
    image.src="https://oros6273.github.io/checkers/img/black-regular-cropped.png";
  }else if(unitType === "redKing"){
    image.src="https://oros6273.github.io/checkers/img/red-king-cropped.png";
  }else{
    image.src="https://oros6273.github.io/checkers/img/black-king-cropped.png";
  }
  return image;
}

class player{
  constructor(name,type){
    this.name = name;
    this.positions = [];
    this.type = type;
  }

  getName(){
    return this.name;
  }

  addPosition(position){
    this.positions.push(position);
  }

  getPositions(){
    return this.positions;
  }

  setType(type){
    this.type = type;
  }

  getType(){
    return this.type;
  }
}

class position{
  constructor(xAxis,yAxis,validCheckerPosition,buttonElement){
    this.xAxis = xAxis;
    this.yAxis = yAxis;
    this.validCheckerPosition = validCheckerPosition;
    this.buttonElement = buttonElement;
    this.positionOccupation = false;
    this.player = null;
  }

  getXAxis(){
    return this.xAxis;
  }

  getYAxis(){
    return this.yAxis;
  }

  getValidCheckerPosition(){
    return this.validCheckerPosition;
  }

  getButtonElement(){
    return this.buttonElement;
  }

  getPositionOccupation(){
    return this.positionOccupation;
  }

  setPlayer(player){
    this.player = player;
  }

  getPlayer(){
    return this.player;
  }

  updatePositionOccupation(){
    if(this.positionOccupation){
      this.positionOccupation = false;
    }else{
      this.positionOccupation = true;
    }
  }

  toString(){
    return `${this.xAxis},${this.yAxis},${this.positionOccupation}`;
  }
}

let lastPosition = null;
let lockedPosition = false;
function addBoardFunctionaility(position){
  position.getButtonElement().addEventListener("click", function e(){
    if(position.getValidCheckerPosition()){
      if(this.hasChildNodes() & this.style.getPropertyValue("border") === "0.5px solid black" & !lockedPosition){
        lockedPosition = true;
        position.getButtonElement().style.border="5px solid green";
        const avaliableLeftPositions = [position];
        const avaliableRightPositions = [position];
        lastPosition = position;
        main:
        while(true){
          for(i in boardPositions){
            const posX = boardPositions[i].getXAxis();
            const posY = boardPositions[i].getYAxis();
            if(boardPositions[i].getPositionOccupation() === false){  
              if(position.getPlayer().getName() === "blackPlayer"){
                if(posX+1 === avaliableLeftPositions[avaliableLeftPositions.length-1].getXAxis() & posY+1 === avaliableLeftPositions[avaliableLeftPositions.length-1].getYAxis()){
                  boardPositions[i].getButtonElement().style.border="5px solid green";
                  avaliableLeftPositions.push(boardPositions[i]);
                  continue main;
                }else if(posX-1 === avaliableRightPositions[avaliableRightPositions.length-1].getXAxis() & posY+1 === avaliableRightPositions[avaliableRightPositions.length-1].getYAxis()){
                  boardPositions[i].getButtonElement().style.border="5px solid green";
                  avaliableRightPositions.push(boardPositions[i]);
                  continue main;
                }
              }else if(position.getPlayer().getName() === "redPlayer"){
                if(posX+1 === avaliableLeftPositions[avaliableLeftPositions.length-1].getXAxis() & posY-1 === avaliableLeftPositions[avaliableLeftPositions.length-1].getYAxis()){
                  boardPositions[i].getButtonElement().style.border="5px solid green";
                  avaliableLeftPositions.push(boardPositions[i]);
                  continue main;
                }else if(posX-1 === avaliableRightPositions[avaliableRightPositions.length-1].getXAxis() & posY-1 === avaliableRightPositions[avaliableRightPositions.length-1].getYAxis()){
                  boardPositions[i].getButtonElement().style.border="5px solid green";
                  avaliableRightPositions.push(boardPositions[i]);
                  continue main;
                }
              }
            }
          }
          break;
        }
      }else if(this.style.getPropertyValue("border") === "5px solid green" & lockedPosition){
        if(position.getXAxis() === lastPosition.getXAxis() & position.getYAxis() === lastPosition.getYAxis()){
          lockedPosition = false;
          resetSectionBorders();
        }else{
          lockedPosition = false;
          resetSectionBorders();
          let button = lastPosition.getButtonElement()
          while (button.firstChild) {
            button.removeChild(button.firstChild);
          }
          this.append(createImage(lastPosition.getPlayer().getType()));
          position.updatePositionOccupation();
          position.setPlayer(lastPosition.getPlayer());
          lastPosition.updatePositionOccupation();
          lastPosition.setPlayer(null);
        }
      }
    }

    function resetSectionBorders(){
      for(i in boardPositions){
        boardPositions[i].getButtonElement().style.border="0.5px solid black";
      }
    }
  });
}

const startButton = document.querySelector(".start-button");
startButton.addEventListener("click",boardSetUp);
const resetButton = document.querySelector(".reset-button");
resetButton.addEventListener("click",resetBoard);
const blackPlayer = new player("blackPlayer");
const redPlayer = new player("redPlayer");