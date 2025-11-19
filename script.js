const pets = [];

function addPet() {
  const name = prompt("Enter your pet's name:");
  const type = prompt("Enter your pet's type:");
  const age = parseInt(prompt("Enter your pet's age:"));
  const pet = {
    name: name,
    type: type,
    age: age,
  };
  pets.push(pet);
  alert('Pet added!');
}

function viewPets() {
  let petList = 'List of pets:\n';
  for (const pet of pets) {
    petList += `${pet.name} (${pet.type}) - ${pet.age} years old\n`;
  }
  alert(petList);
}
