import { describe, expect, it } from "vitest";
import { digitsOnly, formatCardNumber, formatExpiry, getCardNumberError, getExpiryError, isLuhnValid } from "./card";

// Well-known test numbers published by card networks; they pass the Luhn check.
const VISA_TEST = "4242424242424242";
const MASTERCARD_TEST = "5555555555554444";
const AMEX_TEST = "378282246310005";

describe("digitsOnly", () => {
  it("strips spaces, dashes and letters", () => {
    expect(digitsOnly("4242 4242-42a42")).toBe("424242424242");
  });
});

describe("formatCardNumber", () => {
  it("groups digits by four", () => {
    expect(formatCardNumber(VISA_TEST)).toBe("4242 4242 4242 4242");
  });

  it("does not add a trailing space after a full group", () => {
    expect(formatCardNumber("4242")).toBe("4242");
  });

  it("re-formats pasted input and caps it at 19 digits", () => {
    expect(formatCardNumber("4242-4242-4242-4242-4242")).toBe("4242 4242 4242 4242 424");
  });
});

describe("formatExpiry", () => {
  it("inserts the slash after the month", () => {
    expect(formatExpiry("1228")).toBe("12/28");
  });

  it("leaves a partial month alone", () => {
    expect(formatExpiry("1")).toBe("1");
    expect(formatExpiry("12")).toBe("12");
  });

  it("caps input at four digits", () => {
    expect(formatExpiry("12/2899")).toBe("12/28");
  });
});

describe("isLuhnValid", () => {
  it.each([VISA_TEST, MASTERCARD_TEST, AMEX_TEST])("accepts the test number %s", (number) => {
    expect(isLuhnValid(number)).toBe(true);
  });

  it("rejects a number with one wrong digit", () => {
    expect(isLuhnValid("4242424242424241")).toBe(false);
  });

  it("rejects non-digit input", () => {
    expect(isLuhnValid("")).toBe(false);
    expect(isLuhnValid("4242 4242")).toBe(false);
  });
});

describe("getCardNumberError", () => {
  it("accepts a valid number with spaces", () => {
    expect(getCardNumberError("4242 4242 4242 4242")).toBeNull();
  });

  it("requires a value", () => {
    expect(getCardNumberError("  ")).toBe("Card number is required");
  });

  it("checks the length before the checksum", () => {
    expect(getCardNumberError("4242 4242")).toBe("Card number must have 13–19 digits");
  });

  it("rejects a number that fails the Luhn check", () => {
    expect(getCardNumberError("1234 4556 7723 8990")).toBe("Card number is not valid");
  });
});

describe("getExpiryError", () => {
  const now = new Date(2026, 11, 24); // 24 Dec 2026

  it("accepts the current month (valid until its end)", () => {
    expect(getExpiryError("12/26", now)).toBeNull();
  });

  it("accepts a future date", () => {
    expect(getExpiryError("01/27", now)).toBeNull();
  });

  it("rejects a past month", () => {
    expect(getExpiryError("11/26", now)).toBe("Card has expired");
    expect(getExpiryError("12/25", now)).toBe("Card has expired");
  });

  it("requires a value", () => {
    expect(getExpiryError("", now)).toBe("Expiry date is required");
  });

  it("rejects a wrong format and an impossible month", () => {
    expect(getExpiryError("1226", now)).toBe("Use the MM/YY format");
    expect(getExpiryError("13/27", now)).toBe("Month must be between 01 and 12");
    expect(getExpiryError("00/27", now)).toBe("Month must be between 01 and 12");
  });
});
