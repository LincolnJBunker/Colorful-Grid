/**
 * Author: Lincoln Bunker
 * Date: 5 March 2026
 * Purpose: Script for the colorful grid
 */

"use strict";

const gridDiv = document.querySelector('div'); //access the grid-container div
const resetButton = document.getElementById('reset'); //access the Reset Grid button

//function to generate the grid of square
const generateGrid = () => {
    //iterate 25 times to make the correct amount of squares
    for (let i = 0; i < 25; i ++) {
        const square = document.createElement('div'); //make a new square div for each iteration
        square.classList.add('square'); //add the classname 'square'
        square.setAttribute('id', i); //add the id for whatever the index
        square.style.border = '5px solid black'; //style so it can be seen
        square.style.background = 'white'; //set inital background to white

        gridDiv.appendChild(square); //append to parent, gridDiv

        square.addEventListener('click', () => changeColor(square)); //add event listener
    }
}

//function to change the color of a square
//Source that I refered to for help: https://stackoverflow.com/a/5092846
const changeColor = (square) => {
    let randomColor = '#'+(Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0'); //generate a number within the limit and convert it to a hexidecimal
    square.style.background = randomColor; //set the clicked square to randomColor
}

//function to reset the squares back to white
const resetGrid = () => {
    //iterate through the parent div gridDiv
    for (let i = 0; i < gridDiv.children.length; i ++) {
        gridDiv.children[i].style.background = 'white' //at the index of each child, set the background to white
    }
};

resetButton.addEventListener('click', resetGrid); //attach event listener to reset button
generateGrid(); //call function to generate the grid