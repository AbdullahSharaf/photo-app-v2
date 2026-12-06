
function setFlashMessageFadeOut(flashMessageElement) {
    setTimeout(() => {
        let currentOpacity = 2.0;
        let timer = setInterval(() => {
            if (currentOpacity < 0.10){
                clearInterval(timer);
                flashMessageElement.remove();
            }
            currentOpacity = currentOpacity - .10;
            flashMessageElement.style.opacity = currentOpacity;
        }, 50);
    }, 4000);

}

function addFlashFromFrontEnd(message){
    let flashMessageDiv = document.createElement('div');
    let innerFlashDiv = document.createElement('div');
    let innerTextNode = document.createTextNode(message);
    innerFlashDiv.appendChild(innerTextNode);
    flashMessageDiv.appendChild(innerFlashDiv);
    flashMessageDiv.setAttribute('id', 'flash-message');
    innerFlashDiv.setAttribute('id', 'flashInvalid');
    document.getElementsByTagName('body')[0].appendChild(flashMessageDiv);
    setFlashMessageFadeOut(flashMessageDiv);
}

function createCard(postData){
    return `<div id="post-${postData.id}" class="card">
    <img class="card-image" src= "${postData.thumbnail}" alt="Image Not Found">

    <div class="card-body">
        <p class="card-title">${postData.title}</p>
        <p class="card-text">${postData.description}</p>
        <a href="/posts/${postData.id}" id="details-button">More Details </a>
    </div>
</div>`;
}
 
function executeSearch(){
    let searchTerm = document.getElementById('search-text').value;
    if(!searchTerm){
        location.replace('/');
        return;
    }
    let mainContent = document.getElementById('main-content');
    let searchURL= `/posts/search?search=${searchTerm}`;
    fetch(searchURL)
    .then((data) =>{
        return data.json();
    })
    .then((data_json)=>{
        console.log(data_json)
        let newMainContentHTML='';
        data_json.results.forEach((row)=>{
            newMainContentHTML += createCard(row);
        });
        mainContent.innerHTML= newMainContentHTML;
        if(data_json.message){
            addFlashFromFrontEnd(data_json.message);}
    })
    .catch((err)=> console.log(err));
}

let flashElement = document.getElementById("flash-message");
if(flashElement){ setFlashMessageFadeOut(flashElement);}

let searchButton = document.getElementById('search-submit');
if(searchButton){
    searchButton.onclick= executeSearch;
}