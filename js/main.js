
var nameInput=document.getElementById("bookmarkName");
var urlInput=document.getElementById("siteURL");
var addBtn=document.getElementById("addBtn");

var tableContent=document.getElementById("tableContent");

 var nameRegex=/^[A-Za-z0-9_]{1,}$/
 function isNameValid(){
    return nameRegex.test(nameInput.value);
        
 }
 var urlRegex=/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/.*)?$/;
 function isUrlValid(){
    return urlRegex.test(urlInput.value);
    
}
nameInput.onkeyup=function(){
    if(isNameValid() &&isUrlValid()){
        addBtn.removeAttribute("disabled");
    }else{
        addBtn.disabled=true; 
    }
};

urlInput.onkeyup=function(){
    if(isNameValid() &&isUrlValid()){
        addBtn.removeAttribute("disabled");
    }else{
        addBtn.disabled=true; 
    }
};

var bookmarks;
if(localStorage.getItem("bookmarks")){
    bookmarks=JSON.parse(localStorage.getItem("bookmarks"))
    displaySite();
}
else{
    bookmarks=[]
}
function addBookmarkName(){

var bookmark={
    name:nameInput.value,
    url:urlInput.value
}
bookmarks.push(bookmark);

console.log(bookmarks);

localStorage.setItem("bookmarks",JSON.stringify(bookmarks));
displaySite();
nameInput.value = "";
    urlInput.value = "";
    addBtn.disabled = true;

}



function displaySite(){ 
  var cartoona="";
  for( var i=0 ; i<bookmarks.length;i++){
     cartoona+=` <tr>
                            <td>${i+1}</td>
                            <td>${bookmarks[i].name}</td>
                            <td> <button onclick="visitWebsite(${i})" class="btn btn-visit" ><i class="fa-solid fa-eye pe-2"></i>Visit</button> 
                         </td>
                         <td>
                            <button onclick="deleteBook(${i})" class="btn btn-danger "><i class="fa-solid fa-trash-can pe-2"></i>Delete</button>
                         </td>
        
                        
                        </tr>

     
     
     `
  }
    tableContent.innerHTML=cartoona;


}
function visitWebsite(index){
    console.log("clicked",index);
    var url =bookmarks[index].url;
    if(!url.startsWith("http")){
        url="https://"+url;
    }
    window.open(url, "_blank")
}
function deleteBook(index){
    bookmarks.splice(index ,1);
    localStorage.setItem("bookmarks",JSON.stringify(bookmarks));

    displaySite();
}



