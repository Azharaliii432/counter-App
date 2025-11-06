let counter = 0; //variable for counter
let bt1 = document.querySelector("#bt1"); //Accessing the first button (+)
let bt2 = document.querySelector("#bt2"); //Accessing the second button (-)
let reset = document.querySelector("#reset"); //Accessing the reset button

bt1.addEventListener("click", () => {
    counter++; //on each click the counter value will be incremented with +1
    document.getElementById("result").innerHTML = counter; //Storing the counter value in result
    localStorage.setItem("num",counter); //Setting the local storage with key, value pair
    // counter = parseInt(localStorage.getItem("count")) || 0;

    if (counter > 0){ 
        let bt12 = document.querySelector("#bt2");
        bt12.style.display = "inline";
        //if counter is greater than 0, then decrementer(-) button will be showed
    }
    if(counter >= 1){
        let resetVisibility = document.querySelector("#reset");
        resetVisibility.style.display = "inline";
        //reset button will be shown when counter is greater than equal to 1
    }
}
);
bt2.addEventListener("click", () => {
    counter--; //on each click the counter value will be decremented with -1
    document.getElementById("result").innerHTML = counter;
    localStorage.setItem("num",counter);
    // counter = parseInt(localStorage.getItem("count")) || 0;

    if (counter <= 0) {
        let bt11 = document.querySelector("#bt2")
        bt11.style.display = "none";
        //When Counter value will be less than, equal to 0, decrement button will be hidden.
        //To prevent the negative values
    }
})
reset.addEventListener("click", () => {
    counter = 0;//On click the counter value will be reseted to 0;
    document.getElementById("result").innerHTML = counter;//reseted counter result will be shown
    if(counter === 0){
        let reset1 = document.querySelector("#reset");
        reset1.style.display = "none";
        //When counter < 1, the reset button will be hidden.
    }
    

})

