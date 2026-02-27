window.sceneNumber =1;
function advanceScene(sceneNumber){
    if(sceneNumber === 1){
    document.getElementById("images").src = "./images/forest1.jpg";
    document.getElementById("caption").innerHTML = " You stand at the entrance to the forest. The light is warm. The path ahead is clear. Dr. Ralls is waiting.";
    window.sceneNumber = 2;
} else if(sceneNumber === 2){
    document.getElementById("images").src = "./images/forest2.jpg";
    document.getElementById("caption").innerHTML = " You move deeper in. The trees close around you. The light grows thin. Jamie encourages you to seek the One Piece.";
    window.sceneNumber = 3;
} else if(sceneNumber === 3){
    document.getElementById("images").src = "./images/forest3.jpg";
    document.getElementById("caption").innerHTML = "  You have reached the heart of the forest. It is very quiet here. Jiya sees a treasure in the center of the grove.";
    window.sceneNumber = 4;
} else if (sceneNumber === 4){
    const smth =document.getElementById("description");
    smth.classList.remove("hidden");
    smth.innerHTML = " There is nowhere left to go. You sit down among the roots and listen to Genesis' story.";
    document.getElementById("button").disabled = true;
}
}

document.getElementById("button").addEventListener("click", function() {
    advanceScene(window.sceneNumber);
});