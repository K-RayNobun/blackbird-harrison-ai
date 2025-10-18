const sum = require('./sum')

test('add 45 and -19  to see 26', () => {
    expect(sum(45, -19)).toBe(26);
})
