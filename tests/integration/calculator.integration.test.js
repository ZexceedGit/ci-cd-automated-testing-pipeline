/**
 * @jest-environment jsdom
 */

const { add, subtract, multiply } = require('../../sandbox');

describe('Calculator Integration Tests', () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <input id="num1" value="10">
            <input id="num2" value="5">
            <button id="add">Add</button>
            <button id="subtract">Subtract</button>
            <button id="multiply">Multiply</button>
            <p id="result"></p>
        `;

        const num1 = document.getElementById('num1');
        const num2 = document.getElementById('num2');
        const result = document.getElementById('result');

        document.getElementById('add').addEventListener('click', () => {
            result.textContent = add(
                Number(num1.value),
                Number(num2.value)
            );
        });

        document.getElementById('subtract').addEventListener('click', () => {
            result.textContent = subtract(
                Number(num1.value),
                Number(num2.value)
            );
        });

        document.getElementById('multiply').addEventListener('click', () => {
            result.textContent = multiply(
                Number(num1.value),
                Number(num2.value)
            );
        });
    });

    test('should display the addition result', () => {
        document.getElementById('add').click();
        expect(document.getElementById('result').textContent).toBe('15');
    });

    test('should display the subtraction result', () => {
        document.getElementById('subtract').click();
        expect(document.getElementById('result').textContent).toBe('5');
    });

    test('should display the multiplication result', () => {
        document.getElementById('multiply').click();
        expect(document.getElementById('result').textContent).toBe('50');
    });
});