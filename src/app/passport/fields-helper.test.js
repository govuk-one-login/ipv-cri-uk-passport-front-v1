import { fieldsHelper } from "./fields-helper.js";

describe("firstName, middleNames, surname, passportNumber validation fields test", () => {
  it("should be false when first and middle name combined greater than 30 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjjjj",
        middleNames: "jjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(false);
  });

  it("should be true when first and middle name combined less than 30 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjj",
        middleNames: "jjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be false when firstname is only entered and is over 30 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(false);
  });

  it("should be true when firstName is null but middleNames is valid", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "",
        middleNames: "jjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be true when middleNames is null but firstName is valid", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjj",
        middleNames: ""
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be false when combined name is 0 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "",
        middleNames: ""
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(false);
  });

  it("should be true when first and middle name combined is 28 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjj",
        middleNames: "jjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be true when first and middle name plus extra character combined is 29 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjjj",
        middleNames: "jjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be false when first and middle name combined is 30 characters", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjjj",
        middleNames: "jjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(false);
  });

  it("should be true when first name is 30 characters and middle names is null", () => {
    const validator = fieldsHelper.firstNameMiddleNameLengthValidator.bind({
      values: {
        firstName: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
        middleNames: ""
      }
    });

    expect(validator(1, 30, "firstName", "middleNames")).to.equal(true);
  });

  it("should be false when passportNumber is only entered and is under 9 digits", () => {
    const validator = fieldsHelper.passportLengthValidator.bind({
      values: {
        passportNumber: "12345678"
      }
    });

    expect(validator(1, 9, "passportNumber")).to.equal(false);
  });

  it("should be false when passportNumber is only entered and is over 9 digits", () => {
    const validator = fieldsHelper.passportLengthValidator.bind({
      values: {
        passportNumber: "1234567890"
      }
    });

    expect(validator(1, 9, "passportNumber")).to.equal(false);
  });

  it("should be true when passportNumber is only entered and is exactly 9 digits", () => {
    const validator = fieldsHelper.passportLengthValidator.bind({
      values: {
        passportNumber: "123456789"
      }
    });

    expect(validator(1, 9, "passportNumber")).to.equal(true);
  });

  it("should be false when passportNumber undefined", () => {
    const validator = fieldsHelper.passportLengthValidator.bind({
      values: {
        firstName: "undefinedPassportNumber"
      }
    });

    expect(validator(1, 9, "passportNumber")).to.equal(false);
  });

  it("should be false when surname is only entered and is over 30 characters", () => {
    const validator = fieldsHelper.surnameLengthValidator.bind({
      values: {
        surname: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "surname")).to.equal(false);
  });

  it("should be true when surname is only entered and is under 30 characters", () => {
    const validator = fieldsHelper.surnameLengthValidator.bind({
      values: {
        surname: "jjjjjjjjjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "surname")).to.equal(true);
  });

  it("should be true when surname is only entered and is 30 characters", () => {
    const validator = fieldsHelper.surnameLengthValidator.bind({
      values: {
        surname: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjj"
      }
    });

    expect(validator(1, 30, "surname")).to.equal(true);
  });

  it("should be false when surname is undefined", () => {
    const validator = fieldsHelper.surnameLengthValidator.bind({
      values: {
        firstName: "undefinedSurname"
      }
    });

    expect(validator(1, 30, "surname")).to.equal(false);
  });
});
describe("expiryDate validation fields test", () => {
  it("should be true when expiryDate is 1 Year in the future", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear() + 1,
          new Date().getMonth(),
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(true);
  });

  it("should be true when expiryDate is 1 month in the future", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth() + 1,
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(true);
  });

  it("should be true when expiryDate is today", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth(),
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(true);
  });

  it("should be true when expiryDate is 17 months in the past", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth() - 17,
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(true);
  });

  it("should be true when expiryDate is 18 months in the past", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth() - 18,
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(true);
  });

  it("should be false when expiryDate is 19 months in the past", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth() - 19,
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(false);
  });

  it("should be false when expiryDate is 20 months in the past", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear(),
          new Date().getMonth() - 20,
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(false);
  });

  it("should be false when expiryDate is 2 Years in the past", () => {
    const validator = fieldsHelper.expiryDateValidator.bind({
      values: {
        expiryDate: new Date(
          new Date().getFullYear() - 2,
          new Date().getMonth(),
          new Date().getDate()
        )
      }
    });

    expect(validator(1, 18, "expiryDate")).to.equal(false);
  });
});
