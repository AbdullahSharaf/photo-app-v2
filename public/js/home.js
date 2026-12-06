//THIS IS A EXTRA CREDIT FUCTIONALITY THAT I AM WORKING ON


// var count = document.getElementById ("count")
// document.getElementById("getImg").onclick = ImgsFetch;
 
// function ImgsFetch(ev){ 
//     function buildImageDiv(imgLink, title){
//         let div = document.createElement('div');
//         let img = document.createElement('img');
//         img.src = imgLink;
//         img.width = "200";
//         img.height = "200";
//         let titleTag =  document.createElement('p');
//         let text = document.createTextNode(title);
//         titleTag.appendChild(text);
//         div.appendChild(img);
//         div.appendChild(titleTag);
//         div.addEventListener("click", fadeOut)
//         return div;
//     }
//     ev.preventDefault();
//     var url = "https://jsonplaceholder.typicode.com/albums/2/photos";
//     var title= "https://jsonplaceholder.typicode.com/albums/2/photos";
//     fetch(url)
//     fetch (title)
//     .then((response) =>{
//         return response.json();
//     })
//     .then( (data) => {
//         let mainDiv = document.getElementById("img-storage");
//             data.forEach(element => {
//                 let createdCard = buildImageDiv (element.url, element.title)
//                 mainDiv.appendChild(createdCard);
//                 let count = document.getElementById('img-storage').children.length;
//                 document.getElementById('count').innerHTML = `The number of photos being displayed: ${count} `; 
//         });
        
//     })
//     .catch((error) =>{
//         console.log(error);
//     });
// }

// function fadeOut(event){
//     console.log(event)
//     let div = event.currentTarget;
//     let opacityNow = 1.0;
//     let timer = setInterval(() => {
//         if(opacityNow  < 0.5){
//             clearInterval(timer);
//             div.remove();
//             let count = document.getElementById('img-storage').children.length;
//             document.getElementById('count').innerHTML = `The number of photos being displayed: ${count} `;
//         }
//         div.style.opacity = opacityNow;
//         opacityNow -= 0.05;
//     }, 5);
// }




