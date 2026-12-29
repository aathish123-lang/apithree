const advice = document.getElementById("advice");
const btn = document.getElementById("butn");
async function adviceDetails(){
    try {
    advice.innerHTML = "LOADING !...";
    advice.style.display = "flex";
    advice.style.flexDirection = "column";
    advice.style.justifyContent = "center";
    advice.style.textAlign = "center";
    advice.style.color = "white";
    const res = await fetch("https://api.adviceslip.com/advice");
    const value = await res.json();
    advice.innerHTML = "";
    let box = document.createElement("p");
    box.textContent = value.slip.advice;
    box.classList.add("advicer");
    advice.innerHTML="";
    advice.appendChild(box);


    } catch (error) {
        advice.textContent = "YOUR INTERNET OF ! PLEASE ON THE INTERNET";
        advice.style.display = "flex";
        advice.style.flexDirection = "column";
        advice.style.justifyContent = "center";
        advice.style.textAlign = "center";
        advice.style.color = "white";
        console.log(error);
    }
    
}
adviceDetails();

btn.addEventListener("click",()=>{
    adviceDetails();
})