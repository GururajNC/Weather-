let valueSearch= document.querySelector("#searchvalue");
let city=document.querySelector(".city");
let temperature=document.querySelector(".temperature")
let clouds=document.querySelector("#clouds");
let humidity=document.querySelector("#humidity");
let pressure=document.querySelector("#pressure");
let description=document.querySelector(".description");
let main = document.querySelector("main");
let form=document.querySelector("form");

form.addEventListener("submit",(event)=>{
    event.preventDefault();
   if (valueSearch!=""){
        searchweather();
   } 
});

const searchweather=()=>{
    let id = '9505fd1df737e20152fbd78cdb289b6a';
    let url = 'https://api.openweathermap.org/data/2.5/weather?units=metric&appid=' + id;
    fetch(url+'&q='+ valueSearch.value)     // valueSearch.value   -> .value is to get the input value
    .then((response)=>{
        return response.json();
    })
    .then(data=>{
        console.log(data);
        if (data.cod==200){
            city.querySelector("figcaption").innerText=data.name;
            city.querySelector("img").src=`https://flagsapi.com/${data.sys.country}/flat/64.png`
            temperature.querySelector("span").innerText= data.main.temp;
            temperature.querySelector("img").src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
            description.innerText=data.weather[0].description
            clouds.innerText=data.clouds.all+'%';
            humidity.innerText=data.main.humidity+'%';
            pressure.innerText=data.main.pressure+'%';


            

        }else{
                main.classList.add('error');
                setTimeout(() => {
                    main.classList.remove('error');
                }, 1000);
            
        }
        valueSearch.value="";

    })

}

const initApp=()=>{
    valueSearch.value='delhi';
    searchweather();
}
initApp();
