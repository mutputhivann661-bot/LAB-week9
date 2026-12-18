const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const card = document.createElement('div');
  card.classList.add('card');
  card.style.backgroundColor = randomColor();
   
   
  // 2 - Set card text
  const text = document.createElement('p');
  text.textContent = 'Description';
  card.appendChild(text);
  
  // 3 - Set card footer
  const footer = document.createElement('div');
  footer.classList.add('catd-footer');
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove Card';
  footer.appendChild(removeBtn);
  card.appendChild(footer);

  //  4 - Manage footer button
  removeBtn.addEventListener('click', () => {card.remove();});

  // 5 - Add card to containers
  const contianer = document.querySelector('.container');
  container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);