let mealint=[]

async function apiInt() {
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    let data=await res.json()
     mealint=data.meals
    console.log(mealint);
   showMealInt()
   
    
        
}
apiInt()
 function showMealInt() {
     let cartona=``
     for(let i=0; i< mealint.length;i++)
     {
           let desc = mealint[i].strDescription 
            ? mealint[i].strDescription.split(" ").slice(0, 10).join(" ")
            : "No description available"
         cartona+=`
         
             <div class="col-md-3">
                    <div class="inner text-center text-white">
                        <i class="fa-solid fa-drumstick-bite fa-4x" onclick="detailsInt('${mealint[i].strIngredient}')"></i>
                        <p class="mt-2">${desc}</p>
                    </div>
                </div>
        
         `
     }
     document.querySelector('#rowInt').innerHTML=cartona

    
 }
 let mealInt2=[]

async function apiInt2(int) {
    let res=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${int}`)
    let data=await res.json()
     mealInt2=data.meals
    console.log(mealInt2);  
        
}
async function detailsInt(int){
   await apiInt2(int)
   document.querySelector('#intSec2').classList.remove('d-none');
document.querySelector('#intSec').classList.add('d-none');
    
    

    let cartona=``
    for(let i=0; i< mealInt2.length;i++)
    {
        cartona+=`
         <div class="col-md-3">
                    <div class="inner position-relative overflow-hidden">
                        <img src="${mealInt2[i].strMealThumb}" alt="" class="w-100 meal-img">
                        <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-start align-items-center p-3" >
                            <p class="h1">${mealInt2[i].strMeal}</p>
                        </div>
                    </div>
                </div>
        
        `
    }
    document.querySelector('#intData2').innerHTML=cartona


    
}

document.querySelector('#IngredientsA').addEventListener('click',function(){
    document.querySelector('#start').classList.add('d-none')
        document.querySelector('#searchSection').classList.add('d-none')

            document.querySelector('#catSec').classList.add('d-none')

                document.querySelector('#areaSec').classList.add('d-none')

                    document.querySelector('#contactSec').classList.add('d-none')
                    document.querySelector('#intSec').classList.remove('d-none')

})