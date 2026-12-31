import UserLogic from "./UserLogic";

// Same characters as symbolRegex of isStrongPassword in validator
const SpecialCharacters = ' !"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~£';

describe("UserLogic.validatePassword", () => {
  const userLogic = new UserLogic();

  it.each([
    ["Abcdef1!", true],
    ["1!fedcbA", true],
    ["Abcdef1!é", true],
    ["Abcde1!", false],
    ["abcdef1!", false],
    ["ABCDEF1!", false],
    ["Abcdefg!", false],
    ["Abcdefg1", false],
    ["Abcdef1é", false],
    ["", false],
  ])("validates %p as %p", (password, expected) => {
    expect(userLogic.validatePassword(password)).toBe(expected);
  });

  it("counts exactly the special characters", () => {
    const characters = Array.from({length: 0x10000}, (_, code) => String.fromCharCode(code));
    expect(characters.filter((character) => userLogic.validatePassword(`Abcdef1${character}`)).join(""))
      .toBe(SpecialCharacters);
  });
});
