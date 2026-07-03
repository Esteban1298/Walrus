let btnMenuMain = document.querySelector(".menu-main-toggle")
let btnSearch = document.querySelector(".search-toggle")
let btnMenuSocial = document.querySelector(".menu-social-toggle")
let body = document.body

btnMenuMain.addEventListener("click",function(){
    body.classList.toggle("menu-main-active")
    body.classList.remove("search-active")
})

btnSearch.addEventListener("click",function(){
    body.classList.toggle("search-active")
})

btnMenuSocial.addEventListener("click",function(){
    body.classList.toggle("menu-social-active")
    body.classList.remove("search-active")
})