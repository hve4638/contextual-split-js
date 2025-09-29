import { cSplit, cTrim, cTrimLeft, cTrimRight } from '.';

describe('cTrim', () => {
    describe('normal cases', () => {
        it('should trim whitespace from both ends', () => {
            const result = cTrim('  hello world  ');
            expect(result).toEqual({
                value: 'hello world',
                left: '  ',
                right: '  ',
                position: 2
            });
        });

        it('should handle strings with only left whitespace', () => {
            const result = cTrim('   hello');
            expect(result).toEqual({
                value: 'hello',
                left: '   ',
                right: '',
                position: 3
            });
        });

        it('should handle strings with only right whitespace', () => {
            const result = cTrim('hello   ');
            expect(result).toEqual({
                value: 'hello',
                left: '',
                right: '   ',
                position: 0
            });
        });

        it('should handle strings with no whitespace', () => {
            const result = cTrim('hello');
            expect(result).toEqual({
                value: 'hello',
                left: '',
                right: '',
                position: 0
            });
        });
    });

    describe('edge cases', () => {
        it('should handle empty string', () => {
            const result = cTrim('');
            expect(result).toEqual({
                value: '',
                left: '',
                right: '',
                position: 0
            });
        });

        it('should handle string with only whitespace', () => {
            const result = cTrim('   ');
            expect(result).toEqual({
                value: '',
                left: '   ',
                right: '',
                position: 3
            });
        });

        it('should handle various whitespace characters', () => {
            const result = cTrim('\t\n hello \r\n\t');
            expect(result).toEqual({
                value: 'hello',
                left: '\t\n ',
                right: ' \r\n\t',
                position: 3
            });
        });
    });
});

describe('cTrimLeft', () => {
    describe('normal cases', () => {
        it('should trim whitespace from left end only', () => {
            const result = cTrimLeft('  hello world  ');
            expect(result).toEqual({
                value: 'hello world  ',
                left: '  ',
                right: '',
                position: 2
            });
        });

        it('should handle strings with no left whitespace', () => {
            const result = cTrimLeft('hello   ');
            expect(result).toEqual({
                value: 'hello   ',
                left: '',
                right: '',
                position: 0
            });
        });
    });

    describe('edge cases', () => {
        it('should handle empty string', () => {
            const result = cTrimLeft('');
            expect(result).toEqual({
                value: '',
                left: '',
                right: '',
                position: 0
            });
        });

        it('should handle string with only whitespace', () => {
            const result = cTrimLeft('   ');
            expect(result).toEqual({
                value: '',
                left: '   ',
                right: '',
                position: 3
            });
        });

        it('should handle various whitespace characters', () => {
            const result = cTrimLeft('\t\n hello world');
            expect(result).toEqual({
                value: 'hello world',
                left: '\t\n ',
                right: '',
                position: 3
            });
        });
    });
});

describe('cTrimRight', () => {
    describe('normal cases', () => {
        it('should trim whitespace from right end only', () => {
            const result = cTrimRight('  hello world  ');
            expect(result).toEqual({
                value: '  hello world',
                left: '',
                right: '  ',
                position: 0
            });
        });

        it('should handle strings with no right whitespace', () => {
            const result = cTrimRight('   hello');
            expect(result).toEqual({
                value: '   hello',
                left: '',
                right: '',
                position: 0
            });
        });
    });

    describe('edge cases', () => {
        it('should handle empty string', () => {
            const result = cTrimRight('');
            expect(result).toEqual({
                value: '',
                left: '',
                right: '',
                position: 0
            });
        });

        it('should handle string with only whitespace', () => {
            const result = cTrimRight('   ');
            expect(result).toEqual({
                value: '',
                left: '',
                right: '   ',
                position: 0
            });
        });

        it('should handle various whitespace characters', () => {
            const result = cTrimRight('hello world \r\n\t');
            expect(result).toEqual({
                value: 'hello world',
                left: '',
                right: ' \r\n\t',
                position: 0
            });
        });
    });
});