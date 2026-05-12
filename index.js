const catagoryContainer=document.getElementById("catagory-container")


const loadCatagory=()=>{fetch("https://news-api-fs.vercel.app/api/categories")
.then(res=>res.json())
.then(data=>{

const categories=data.categories
showCategory(categories)

})
.catch(err=>{
    
})}


const showCategory=(categories)=>{categories.forEach(cat=>{
    catagoryContainer.innerHTML+=`<li class="hover:border-b-4 hover:border-red-500 border-red-600 cursor-pointer">${cat.title}</li>`
    catagoryContainer.addEventListener("click",(e)=>{
        if(e.target.localName==="li"){
            const allLi=document.querySelectorAll("li")
            allLi.forEach(li=>{
                li.classList.remove("border-b-4")
            })
           
            e.target.classList.add("border-b-4")
        }
    })
})}


// const loadCatagoryAsync=async()=>{
//     try {const res=await fetch("https://news-api-fs.vercel.app/api/categories")
//      const data =await res.json()
//      console.log(data)
        
//     } catch (error) {
//         console.log(error)
        
//     }
     
// }

loadCatagory()
// loadCatagoryAsync()