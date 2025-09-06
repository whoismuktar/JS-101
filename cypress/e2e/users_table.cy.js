// const { describe, beforeEach } = require("node:test");

console.log(1234567, { cy });

describe("Users Table Test", () => {
  console.log(123456, { cy });
  beforeEach(() => {
    cy.visit("http://127.0.0.1:5500");
  });

  it("Loads users and populate the table", () => {
    cy.intercept("GET", "https://jsonplaceholder.typicode.com/users").as(
      "getUsers"
    );
    cy.wait("@getUsers");

    cy.get("#usersTable").find("tr").should("have.length", 10);
  });
});
