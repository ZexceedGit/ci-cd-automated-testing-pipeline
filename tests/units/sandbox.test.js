const {add, subtract, multiply} = require('../../sandbox')

describe("should the three operations work", () => {
    
    test("addition test", () => {
        expect(add(3,5)).toBe(8)
        expect(add(40,77)).toBe(117)
    })

    test("subtract test", () => {
        expect(subtract(5,3)).toBe(2)
        expect(subtract(10,19)).toBe(-9)
    })

    test('multiplication test', () => {
        expect(multiply(10,3)).toBe(30)
        expect(multiply(70,9)).toBe(630)
    })
})