import { setWorldConstructor } from "@cucumber/cucumber";

const users = {
  "Authenticatable Anita": {},
  "Erroring Ethem": {},
  "Not Authenticatable Neil": {},
  "Validating Valerie": {}
};

class CustomWorld {
  constructor() {
    this.allUsers = users;
  }
}

setWorldConstructor(CustomWorld);
