let mealStat=[]

const startSec=document.querySelector('#start')
const section2=document.querySelector('#section2')

async function apiStart() {
    let res=await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=`)
    let data=await res.json()
     mealStat=data.meals
    // console.log(mealStat);
    showMealStart()
   
    
        
}
apiStart()

function showMealStart() {
    let cartona=``
    for(let i=0; i< mealStat.length;i++)
    {
        cartona+=`
         <div class="col-md-3">
                    <div class="inner position-relative overflow-hidden">
                        <img src="${mealStat[i].strMealThumb}" alt="" class="w-100 meal-img">
                        <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-start align-items-center p-3" onclick="details(${mealStat[i].idMeal})">
                            <p class="h1">${mealStat[i].strMeal}</p>
                        </div>
                    </div>
                </div>
        
        `
    }
    document.querySelector('#startData').innerHTML=cartona

    
}
function details(id){
    // console.log(id);
        startSec.classList.add('d-none')
    section2.classList.remove('d-none')
    let cartona=``


    let ingredientsHTML = "";



    for(let i=0;i<mealStat.length;i++)
    {
        if(id==mealStat[i].idMeal)
        {
            for (let j = 1; j <= 20; j++) {
    let ing = mealStat[i][`strIngredient${j}`];
    let mea = mealStat[i][`strMeasure${j}`];

    
    if (ing && ing.trim() !== "") {
        ingredientsHTML += `
            <span class="rounded-3 bg-info-subtle  p-1 text-info  ">
                ${ing}  ${mea ? mea : ""}
            </span>
        `;
    }
}
            
    
    cartona+=`
     <div class="col-md-5 ">
                    <div class="inner_desc ">
                        <img src="${mealStat[i].strMealThumb}" alt="" class="w-100 rounded-5 ">
                        <h1 class="text-capitalize mt-3 text-white">${mealStat[i].strMeal}</h1>
                    </div>
                </div>
                <div class="col-md-7">
                    <div class="inner_desc">
                        <h2 class="text-capitalize text-white">instructions</h2>
                        <p class="text-white">${mealStat[i].strInstructions}</p>
                        <h2 class="text-capitalize text-white">place : ${mealStat[i].strArea}</h2>
                        <h2 class="text-capitalize text-white">category :  ${mealStat[i].strCategory}</h2>
                        <h3 class="text-capitalize text-white mb-4">recipes : </h3>
                        <div class="d-flex gap-1 flex-wrap">
                        ${ingredientsHTML}</div>

                        



                        <h2 class="text-capitalize mt-3  mb-3 text-white">tags :</h2>
                        <button class="px-3 py-2 bg-success rounded-4  text-capitalize btn-outline-success btn"><a
                                href=" ${mealStat[i].strSource}" class="text-decoration-none text-white">source</a></button>
                        <button class="p-2 bg-danger px-3 py-2 rounded-4  text-capitalize btn-outline-danger btn"><a
                                href="${mealStat[i].strYoutube}" class="text-decoration-none text-white">youtube</a></button>

                    </div>
                </div>`
               break
  
    

            
        }
        
    }
    document.querySelector('#detailss').innerHTML=cartona

}




/* Set the width of the side navigation to 250px */

function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
  document.querySelector('.navvv').style.transform = "translateX(250px)";
  document.querySelector('.closebtn').classList.remove('d-none');
  document.querySelector('#openicon').classList.add('d-none');

  const links = document.querySelectorAll('#mySidenav div a');
  links.forEach((link, index) => {
    // link.classList.remove('opacity-0')
    link.classList.remove('animate__animated', 'animate__slideInUp'); 
        link.classList.add('opacity-0'); 


    setTimeout(() => {
      link.classList.add('animate__animated', 'animate__slideInUp');
              link.classList.remove('opacity-0'); 

    }, index * 200); 
  });
}




/* Set the width of the side navigation to 0 */
function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.querySelector('.navvv').style.transform="translateX(0px)";
     document.querySelector('.closebtn').classList.add('d-none');
    document.querySelector('#openicon').classList.remove('d-none');



}




const searchA=document.querySelector('#SearchA')
const searchSection=document.querySelector('#searchSection')
searchA.addEventListener('click',function(){

    searchSection.classList.remove('d-none')
    startSec.classList.add('d-none')
})




