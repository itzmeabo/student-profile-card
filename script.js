 const profileContainer = document.querySelector('#profile-container');

const imgElement = document.createElement('img');
const h2Element = document.createElement('h2');
const pElement = document.createElement('p');

imgElement.src = 'myURL';
imgElement.alt = 'Student Avatar';
imgElement.classList.add('profile-avatar');

// Set student name
h2Element.textContent = 'Ashley Mananquil';
h2Element.classList.add('profile-name');

// Set student bio
pElement.textContent = 'Future professional graphic designer, programmer and artist.';
pElement.classList.add('profile-bio');

// Step 4: Append elements to the Profile Container
profileContainer.appendChild(imgElement);
profileContainer.appendChild(h2Element);
profileContainer.appendChild(pElement);


 