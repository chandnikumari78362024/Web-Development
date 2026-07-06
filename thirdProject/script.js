const decrement=document.getElementById('decrement-btn');
const increment=document.getElementById('increment-btn');
const counter=document.getElementById('counter-value');
const reset=document.getElementById('reset-btn');
let count=0;
increment.addEventListener('click',()=>{
    count+=1;
    counter.textContent=count;
});
decrement.addEventListener('click',()=>{
    if(count>0){
        count-=1;
    }
    counter.textContent=count;
});
reset.addEventListener('click',()=>{
    count=0;
    counter.textContent=count;
});