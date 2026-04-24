const form=document.querySelector("form");

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const height=parseInt(document.querySelector("#height").value);//input ki value asie ,milti hai but string me milti hai 
    const weight=parseInt(document.querySelector("#weight").value);

    const results=document.querySelector("#results");

    if(height === "" || height <= 0 || height===isNaN(height)){
        results.innerHTML="Please enter valid height and weight";
    }else if(weight === "" || weight <= 0 || weight===isNaN(weight)){
        results.innerHTML="Please enter valid height and weight";
    }else{
        const bmi=(weight/(height/100)**2).toFixed(2);
        results.innerHTML=`Your BMI is ${bmi}`;
    }
    
}); 