let mealCat=[]
const catSec=document.querySelector('#catSec')
async function apiCat() {
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    let data=await res.json()
     mealCat=data.categories
    // console.log(mealCat);
    showMealCat()
    
   
    
        
}
apiCat()


function showMealCat() {
    let cartona=``
    
    for(let i=0; i< mealCat.length;i++)
    {
        cartona+=`
        <div class="col-md-3">
                <div class="inner position-relative overflow-hidden">
                    <img src="${mealCat[i].strCategoryThumb}" alt="" class="w-100">
                    <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-center align-items-center flex-column p-3 rounded-3" onclick="detailsCat('${mealCat[i].strCategory}')">
                        <h2>${mealCat[i].strCategory}</h2>
                        <p class="text-center">${mealCat[i].strCategoryDescription.split(" ").slice(0,10).join(" ")}</p>
                    </div>
                </div>
            </div>
        
        `
    }
    document.querySelector('#rowCat').innerHTML=cartona

    
}
let mealCat2=[]
async function apiCat2(cat) {
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`)
    let data=await res.json()
     mealCat2=data.meals
    console.log(mealCat2);
    
    
   
    
        
}

async function detailsCat(cat){
   await apiCat2(cat)
   document.querySelector('#catSec2').classList.remove('d-none');

     catSec.classList.add('d-none')
    

    let cartona=``
    for(let i=0; i< mealCat2.length;i++)
    {
        cartona+=`
         <div class="col-md-3">
                    <div class="inner position-relative overflow-hidden">
                        <img src="${mealCat2[i].strMealThumb}" alt="" class="w-100 meal-img">
                        <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-start align-items-center p-3" onclick="det('${mealCat2[i].idMeal}')">
                            <p class="h1">${mealCat2[i].strMeal}</p>
                        </div>
                    </div>
                </div>
        
        `
    }
    document.querySelector('#catData2').innerHTML=cartona


    
}
async function apiStart() {
    let res=await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=`)
    let data=await res.json()
     mealStat=data.meals
    // console.log(mealStat);
    
   
    
        
}
apiStart()
function det(id) {
        document.querySelector('#catSec').classList.add('d-none')

    document.querySelector('#catSec2').classList.add('d-none')
    document.querySelector('#catSec3').classList.remove('d-none')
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
    document.querySelector('#rowCat3').innerHTML=cartona

}


document.querySelector('#CategoriesA').addEventListener('click',function(){
    document.querySelector('#start').classList.add('d-none')
        document.querySelector('#searchSection').classList.add('d-none')

            document.querySelector('#intSec').classList.add('d-none')

                document.querySelector('#areaSec').classList.add('d-none')

                    document.querySelector('#contactSec').classList.add('d-none')
                    catSec.classList.remove('d-none')

})