const { calculateInterest } = require('../script.js');

describe("Interest Calculator Unit Tests", () => {
    
    it("should calculate simple interest correctly", () => {
        expect(calculateInterest(1000, 5, 2)).toBe(100);
    });

    it("should return 0 for invalid non-numeric inputs", () => {
        expect(calculateInterest("abc", 5, 2)).toBe(0);
        expect(calculateInterest(1000, null, 2)).toBe(0);
    });

});