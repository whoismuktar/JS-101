// number
var age = 99;

// string
let firstName = "Muktar";
const lastName = "Yusuf";

// boolean
const areYouANigerian = true;
const areYouBritish = false;

// undefined
let middleName = undefined;

// null
const schooolAttended = null;

// Object
const person = {
  firstName,
  lastName,
  middleName,
  age: age,
  maritalStatus: "single",
  stateOfOrigin: "Lagos State",
};

// Array
const initialArray = [];
const myBestFriends = [1, "Muktar", lastName, person, initialArray];

// Function
function myFirstFunction() {
  firstName = "Adenike";
}

const mySecondFunction = () => {
  // lastName = "Adenike";
  middleName = "Kehinde";

  person.surname = "Mosope";
};

const greetUser = () => {
  const KEYWORD = "MAY";

  const promptedUsername = prompt("What is your Name?");
  const usernameEL = document.getElementById("user-name");

  usernameEL.textContent = promptedUsername;
};

function populateUsersOnScreen(myUsers) {
  console.log("Users gotten", myUsers);

  const tbody = document.querySelector("#usersTable");
  tbody.innerHTML = "";

  for (let i = 0; i < myUsers.length; i++) {
    const user = myUsers[i];

    const tr = document.createElement("tr");

    const snTd = document.createElement("td");
    snTd.textContent = i + 1;

    const nameTd = document.createElement("td");
    nameTd.textContent = user.name;

    const emailTd = document.createElement("td");
    emailTd.textContent = user.email;

    const phoneTd = document.createElement("td");
    phoneTd.textContent = user.phone;

    const companyTd = document.createElement("td");
    companyTd.textContent = user.company.name;

    tr.appendChild(snTd);
    tr.appendChild(nameTd);
    tr.appendChild(emailTd);
    tr.appendChild(phoneTd);
    tr.appendChild(companyTd);

    tbody.appendChild(tr);
  }

  console.log("Hello");
}

function fetchUsers() {
  const url = "https://jsonplaceholder.typicode.com/users";
  fetch(url)
    .then(async (res) => {
      const users = await res.json();

      console.log("i have a success --->", users);

      populateUsersOnScreen(users);
    })
    .catch((error) => {
      console.log("i have an error ---> ", error);
    });
}

fetchUsers();
