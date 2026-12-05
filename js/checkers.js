function boardSetUp(){
  const boardPositions = [];
  let boardConditionEven = true;
  for(let yPos = 1; yPos <= 8; yPos++){
    const checkerBoard = document.querySelector(".checker-board");
    for(let xPos = 1; xPos <= 8; xPos++){
      const boardSection = document.createElement("button");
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
    if(((boardPositions[i].getYAxis() > 0 & boardPositions[i].getYAxis() < 4) || (boardPositions[i].getYAxis() > 5 & boardPositions[i].getYAxis() < 9)) & boardPositions[i].getValidCheckerPosition()){
      const image = document.createElement("img");
      image.src="https://oros6273.github.io/checkers/img/black-regular-cropped.png";
      buttonSection = boardPositions[i].getButtonElement();
      buttonSection.append(image);
    }
  }
}

class position{
  constructor(xAxis,yAxis,validCheckerPosition,buttonElement){
    this.xAxis = xAxis;
    this.yAxis = yAxis;
    this.validCheckerPosition = validCheckerPosition;
    this.buttonElement = buttonElement;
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

  toString(){
    return `${xAxis},${yAxis}`;
  }
}

const startButton = document.querySelector(".start-button");
startButton.addEventListener("click",boardSetUp);