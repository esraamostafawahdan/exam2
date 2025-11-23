let mealArea=[]

async function apiArea() {
    let res=await fetch(`https://themealdb.com/api/json/v1/1/list.php?a=list`)
    let data=await res.json()
     mealArea=data.meals
    // console.log(mealArea);
    showMealArea()
   
    
        
}
apiArea()
 function showMealArea() {
     let cartona=``
     for(let i=0; i< mealArea.length;i++)
     {
         cartona+=`
         
                <div class="col-md-3">
                    <div class="innerr text-center text-white">
                        <i class="fa-solid fa-house-laptop fa-5x mb-2" onclick="detailsArea('${mealArea[i].strArea}')"></i>
                        <h2 class="text-center">${mealArea[i].strArea}</h2>

                    </div>
                </div>
        
         `
     }
     document.querySelector('#rowArea').innerHTML=cartona

    
 }
 let mealArea2=[]

async function apiArea2(area) {
    let res=await fetch(`https://themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    let data=await res.json()
     mealArea2=data.meals
    console.log(mealArea2);
    
   
    
        
}
async function detailsArea(area){
   await apiArea2(area)
   document.querySelector('#areaSec2').classList.remove('d-none');
document.querySelector('#areaSec').classList.add('d-none');
    
    

    let cartona=``
    for(let i=0; i< mealArea2.length;i++)
    {
        cartona+=`
         <div class="col-md-3">
                    <div class="inner position-relative overflow-hidden">
                        <img src="${mealArea2[i].strMealThumb}" alt="" class="w-100 meal-img">
                        <div class="item w-100 h-100 position-absolute top-0 start-0 end-0 bottom-0 d-flex justify-content-start align-items-center p-3" onclick="det('${mealCat2[i].idMeal}')">
                            <p class="h1">${mealArea2[i].strMeal}</p>
                        </div>
                    </div>
                </div>
        
        `
    }
    document.querySelector('#areaData2').innerHTML=cartona


    
}








document.querySelector('#AreaA').addEventListener('click',function(){
    document.querySelector('#start').classList.add('d-none')
        document.querySelector('#searchSection').classList.add('d-none')

            document.querySelector('#catSec').classList.add('d-none')

                document.querySelector('#intSec').classList.add('d-none')

                    document.querySelector('#contactSec').classList.add('d-none')
                    document.querySelector('#areaSec').classList.remove('d-none')

})