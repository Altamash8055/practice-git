let click=document.querySelector("body");//selecting the body element to add event listener on it
let text=document.querySelector("#text");//selecting the text element to change its color when background color changes
let color="white"; //initially setting the color variable to white, which will be used to toggle between white and black background colors
click.addEventListener("click",()=>{

    if(color==="white"){
      click.style.backgroundColor="black"; //for background color to be black
      text.style.color="white"; //for text color to be visible on black background
      color="black";//updating the color variable to black, so that next time when the button is clicked, it will change back to white
      
    }else{
        click.style.backgroundColor="white";//for background color to be white
        text.style.color="black";  //for text color to be visible on white background
        color="white";// updating the color variable to white, so that next time when the button is clicked, it will change back to black
    }
});