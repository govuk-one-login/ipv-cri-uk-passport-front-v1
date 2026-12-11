import { validators } from "hmpo-form-wizard/lib/validation/index.js";

export const fieldsHelper = {
  firstNameMiddleNameLengthValidator(
    _value,
    length,
    firstNameField,
    middleNameField
  ) {
    const firstName = this.values[firstNameField];
    const middleName = this.values[middleNameField];

    const middleNameLength = validators.string(middleName)
      ? middleName.length
      : 0;
    const firstNameLength = validators.string(firstName) ? firstName.length : 0;

    const singleName = firstNameLength === 0 || middleNameLength === 0;

    const extraCharacter = singleName ? 0 : 1;
    //This logic will add an extra character to nameMax (see below) if both first and
    //middle name fields are used, in order to ensure we remain within 30 characters limit

    const firstNameMin = firstNameLength > 0;
    const middleNameMin = middleNameLength > 0;
    const nameMin = firstNameMin || middleNameMin;
    const nameMax =
      firstNameLength + extraCharacter + middleNameLength <= length;

    return nameMin && nameMax;
  },
  surnameLengthValidator(_value, length, surnameField) {
    const surname = this.values[surnameField];

    if (!surname) {
      return false;
    }

    const surnameLength = validators.string(surname) ? surname.length : 0;

    const surnameMin = surnameLength > 0;
    const surnameMax = surnameLength <= length;

    return surnameMin && surnameMax;
  },
  passportLengthValidator(_value, length, passportField) {
    const passport = this.values[passportField];

    if (!passport) {
      return false;
    }

    const passportLength = validators.string(passport) ? passport.length : 0;

    const passportExactLength = passportLength === length;

    return passportExactLength;
  },
  expiryDateValidator(_value, validMonths, expiryDateField) {
    let earliestValidDate = new Date(
      new Date().getFullYear(),
      new Date().getMonth() - validMonths,
      new Date().getDate()
    );

    const expiryDate = new Date(this.values[expiryDateField]);

    // Note always compare as Dates
    return expiryDate >= earliestValidDate;
  }
};
