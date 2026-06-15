let btn=document.querySelector("button");//for selection
let input=document.querySelector("input");
let ul=document.querySelector("ul");


btn.addEventListener("click",function(){
    let item=document.createElement("li");//creating new list item for adding new task
    item.innerText=input.value;//setting new innner text value 

    let delbtn=document.createElement("button");//creating new button for deleting the task
    delbtn.innerText="delete";
    delbtn.classList.add("delete");//adding delete button class as delete

    item.appendChild(delbtn);//delbtn is added along item
    ul.appendChild(item);//item is added in ul as a child
    input.value=""; //used to set input value to null

});

ul.addEventListener("click",function(event){
    if(event.target.nodeName=='BUTTON'){
        let item=event.target.parentElement;
        console.log(`${item.innerText} was deleted`);
        item.remove();//remove target button
    }
})
