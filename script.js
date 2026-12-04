const seats=document.getElementsByClassName("seat");
const ul1=document.getElementById("ul1");
const ul2=document.getElementById("ul2");
const ul3=document.getElementById("ul3");
const apply=document.getElementById("apply");
let seatAvailable=document.getElementById("seat-avail");
let sit=document.getElementById("seat-select");
let sum=0;
let totalPrice=document.getElementById("total-price");
let grandTotal=document.getElementById("grand-total");
const discount=document.getElementById("discount");
const discountAmount=document.getElementById("discount-amount");
const email=document.getElementById("email");
const name=document.getElementById("name");
const number=document.getElementById("number");
let count=0;
let discountRate=0;

function updateTotals(){
    totalPrice.innerText=sum;
    grandTotal.innerText=sum*(1-discountRate);

    if(discountRate>0){
        discountAmount.innerText="Discount : "+(sum-discountRate*sum);
    }
    else{
        discountAmount.innerText="";
    }
}

for (const seat of seats){
    seat.addEventListener("click", function(){
        if(seat.classList.contains("selected")){
            seat.classList.remove("selected");
            seat.style.backgroundColor="";

            const selectedSeatIndex=Array.from(ul1.children).findIndex(function(item){
                return item.innerText===seat.innerText;
            });
            if(selectedSeatIndex!==-1){
                ul1.children[selectedSeatIndex].remove();
                ul2.children[selectedSeatIndex].remove();
                ul3.children[selectedSeatIndex].remove();
            }

            count--;
            sum=550*count;
            sit.innerText=count;
            seatAvailable.innerText=40-count;
            updateTotals();
            return;
        }
        if(count >= 4){
            alert("you can't choose more than 4 seat");
        }
        else{
        count++;
        seat.classList.add("selected");
        sit.innerText=count;
        seatAvailable.innerText=40-count;
        seat.style.backgroundColor ="green";
        let li=document.createElement("li");
        li.innerText=seat.innerText;
        let li1=document.createElement("li");
        let li2=document.createElement("li");
        li1.innerText="Economy";
        li2.innerText=550;
        ul1.appendChild(li);
        ul2.appendChild(li1);
        ul3.appendChild(li2); 
        sum=550*count;
        updateTotals();
       }
    })
}

apply.addEventListener("click",function(){
    const input=document.getElementById("input-field").value.toLowerCase();
    if (input==="couple20"){
        discountRate=0.20;
        document.getElementById("input-field").value="";
        updateTotals();
    }
    else if(input==="new15"){
        discountRate=0.15;
        document.getElementById("input-field").value="";
    }
    else{
        discountRate=0;
        updateTotals();
        discountAmount.innerText="Invalid coupon";
        return;
    }
    updateTotals();
})

const btn1=document.getElementById("btn1");
btn1.addEventListener("click",function(){
    if (count<1){
        alert("please choose a seat first");
    }
    else if(!/^\d{11}$/.test(number.value)){
        alert("please enter a valid number");
    }
    else if(!name.value ){
        alert("please enter a name");
    }
    else{
        document.getElementById("selling").classList.add("hidden");
        document.getElementById("sec2").classList.add("hidden");
        document.getElementById("sec1").classList.add("hidden");
        document.getElementById("head").classList.add("hidden");
        document.getElementById("foot").classList.add("hidden");
        document.getElementById("success").classList.remove("hidden");
    }
})
function previus(){
    document.getElementById("selling").classList.remove("hidden");
    document.getElementById("sec2").classList.remove("hidden");
    document.getElementById("sec1").classList.remove("hidden");
    document.getElementById("head").classList.remove("hidden");
    document.getElementById("foot").classList.remove("hidden");
    document.getElementById("success").classList.add("hidden");
    name.value="";
    number.value="";
    email.value="";
    document.getElementById("input-field").value="";
    ul1.innerHTML="";
    ul2.innerHTML="";
    ul3.innerHTML="";
    count=0;
    sum=0;
    discountRate=0;
    sit.innerText="0";
    seatAvailable.innerText="40";
    discountAmount.innerText="";
    for(const seat of seats){
        seat.classList.remove("selected");
        seat.style.backgroundColor="";
    }
    updateTotals();
}

