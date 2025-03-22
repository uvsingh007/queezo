
document.addEventListener('DOMContentLoaded', async () => {
  const role = localStorage.getItem("role")
  if(role!=="Admin"){
    window.location.href="./../../pages/dashboard.html"
  }
    const languageList = document.getElementById('language-list');
    
    const response = await fetch('http://localhost:3000/languages');
    const languages = await response.json();
    console.log(languages)
    languages.forEach(language => {
       let card = createCard(language);
       languageList.append(card);
    });
  });
  
  function createCard(languages){
    const languageDiv = document.createElement('div');
    const languageTitle = document.createElement('h1');
    const languageImage = document.createElement('img');
    const languageUpdateButton = document.createElement('button');
    const languageDeleteButton = document.createElement('button');
    const imageURL = `http://localhost:3000/${languages.languageImage}`
    languageTitle.textContent = languages.languageTitle  ;
    languageImage.src = imageURL;
    languageUpdateButton.textContent = "Update" ;
    languageDeleteButton.textContent = "Delete" ;

    languageDiv.append(languageImage,languageTitle,languageUpdateButton,languageDeleteButton);
    return languageDiv ;
  }
  async function updateLanguage(languageId) {
  }
  
  async function deleteLanguage(languageId) {
  }
  