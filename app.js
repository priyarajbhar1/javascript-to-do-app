// let btn = document.querySelector("button"); //first

// btn.addEventListener("click", function() {
//     let h3 = document.querySelector('h3'); //third
//     let randomColor = getRandomColor();
//     h3.innerText = randomColor;

//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor; // fourth

//     console.log("color updated")  
// });

// function getRandomColor() {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;                                  //second
// }


let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul")


btn.addEventListener("click", function() {
    let item = document.createElement("li")

    if(inp.value == ""){
        alert("Enter a task")
    }else{
         item.innerText = inp.value;
         let delbtn = document.createElement("button");
         delbtn.innerText = "delete"
         delbtn.classList.add("delete");

         item.appendChild(delbtn);
         ul.appendChild(item);
    }

    inp.value = "";

});


ul.addEventListener("click", () => {
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("Task deleted");
    }
})