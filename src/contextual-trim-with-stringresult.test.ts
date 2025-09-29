import { cSplit, cTrim, cTrimLeft, cTrimRight } from '.';


describe('trim with StringResult input', () => {
    test('should trim StringResult and combine contexts', () => {
        const initialResult = {
            value: '  hello world  ',
            left: 'prefix_',
            right: '_suffix',
            position: 10
        };

        const result = cTrim(initialResult);
        expect(result).toEqual({
            value: 'hello world',
            left: 'prefix_  ',
            right: '  _suffix',
            position: 12
        });
    });

    test('should handle StringResult with no whitespace', () => {
        const initialResult = {
            value: 'hello',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        };

        const result = cTrim(initialResult);
        expect(result).toEqual({
            value: 'hello',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        });
    });

    test('should handle StringResult with only whitespace', () => {
        const initialResult = {
            value: '   ',
            left: 'prefix_',
            right: '_suffix',
            position: 8
        };

        const result = cTrim(initialResult);
        expect(result).toEqual({
            value: '',
            left: 'prefix_   ',
            right: '_suffix',
            position: 11
        });
    });

    test('should handle StringResult with various whitespace types', () => {
        const initialResult = {
            value: '\t\n hello \r\n',
            left: 'start_',
            right: '_end',
            position: 3
        };

        const result = cTrim(initialResult);
        expect(result).toEqual({
            value: 'hello',
            left: 'start_\t\n ',
            right: ' \r\n_end',
            position: 6
        });
    });
});

describe('trimLeft with StringResult input', () => {
    test('should trim left whitespace from StringResult', () => {
        const initialResult = {
            value: '  hello world  ',
            left: 'prefix_',
            right: '_suffix',
            position: 10
        };

        const result = cTrimLeft(initialResult);
        expect(result).toEqual({
            value: 'hello world  ',
            left: 'prefix_  ',
            right: '_suffix',
            position: 12
        });
    });

    test('should handle StringResult with no left whitespace', () => {
        const initialResult = {
            value: 'hello  ',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        };

        const result = cTrimLeft(initialResult);
        expect(result).toEqual({
            value: 'hello  ',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        });
    });

    test('should handle StringResult with only whitespace', () => {
        const initialResult = {
            value: '   ',
            left: 'prefix_',
            right: '_suffix',
            position: 7
        };

        const result = cTrimLeft(initialResult);
        expect(result).toEqual({
            value: '',
            left: 'prefix_   ',
            right: '_suffix',
            position: 10
        });
    });
});

describe('trimRight with StringResult input', () => {
    test('should trim right whitespace from StringResult', () => {
        const initialResult = {
            value: '  hello world  ',
            left: 'prefix_',
            right: '_suffix',
            position: 10
        };

        const result = cTrimRight(initialResult);
        expect(result).toEqual({
            value: '  hello world',
            left: 'prefix_',
            right: '  _suffix',
            position: 10
        });
    });

    test('should handle StringResult with no right whitespace', () => {
        const initialResult = {
            value: '  hello',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        };

        const result = cTrimRight(initialResult);
        expect(result).toEqual({
            value: '  hello',
            left: 'prefix_',
            right: '_suffix',
            position: 5
        });
    });

    test('should handle StringResult with only whitespace', () => {
        const initialResult = {
            value: '   ',
            left: 'prefix_',
            right: '_suffix',
            position: 7
        };

        const result = cTrimRight(initialResult);
        expect(result).toEqual({
            value: '',
            left: 'prefix_',
            right: '   _suffix',
            position: 7
        });
    });
});