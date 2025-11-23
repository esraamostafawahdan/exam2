const searchFirstNameInput = document.querySelector('#searchFirstName');
const searchNameInput = document.querySelector('#searchName');
const rowSearch = document.getElementById('rowSearch');

let final = [];


async function searchByName(name) {
    let res = await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();
    final = data.meals;
    display(final);
}


async function searchByLetter(letter) {
    if (letter.length !== 1) return;
    let res = await fetch(`https://themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    final = data.meals;
    display(final);
}


function display(meals) {
  
    let cartona = ``;
    for (let i = 0; i < meals.length; i++) {
        cartona += `
        <div class="col-md-3 ">
            <div class="inner position-relative overflow-hidden">
                <img src="${meals[i].strMealThumb}" 
                     alt="" 
                     class="w-100 meal-img">
                <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-start align-items-center p-3" onclick="det('${meals[i].idMeal}')">
                    <p class="h1">${meals[i].strMeal}</p>
                </div>
            </div>
        </div>`;
    }
   document.querySelector('#rowSearch').innerHTML = cartona;
}
async function apiStart() {
    let res=await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=`)
    let data=await res.json()
     mealStat=data.meals
    // console.log(mealStat);
    
   
    
        
}
apiStart()
function det(id) {
    document.querySelector('#searchSection').classList.add('d-none')
    document.querySelector('#searchSec2').classList.remove('d-none')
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
    document.querySelector('#rowSearch2').innerHTML=cartona

}

