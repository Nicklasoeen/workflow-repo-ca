import { getUsername } from "../js/utils/storage.js";

describe("getUsername", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns the name from user object in storage", () => {
    localStorage.setItem("user", JSON.stringify({ name: "Nicklas" }));
    expect(getUsername()).toBe("Nicklas");
  });

  it("returns null when no user exists in storage", () => {
    expect(getUsername()).toBeNull();
  });
});
