import { cSplit, cTrim, cTrimLeft, cTrimRight } from '.';

describe('cSplit with StringResult input', () => {
    test('should split StringResult by delimiter and maintain context', () => {
        const initialResult = {
            value: 'hello_world_test',
            left: 'prefix_',
            right: '_suffix',
            position: 7
        };

        const result = cSplit(initialResult, '_');
        expect(result).toEqual([
            {
                value: 'hello',
                position: 7,
                left: 'prefix_',
                right: '_world_test_suffix'
            },
            {
                value: 'world',
                position: 7 + 'hello_'.length,
                left: 'prefix_hello_',
                right: '_test_suffix'
            },
            {
                value: 'test',
                position: 7 + 'hello_world_'.length,
                left: 'prefix_hello_world_',
                right: '_suffix'
            }
        ]);
    });

    test('should handle empty StringResult value', () => {
        const initialResult = {
            value: '',
            left: 'prefix_',
            right: '_suffix',
            position: 7
        };

        const result = cSplit(initialResult, ',');
        expect(result).toEqual([
            {
                value: '',
                position: 7,
                left: 'prefix_',
                right: '_suffix'
            }
        ]);
    });

    test('should handle StringResult with delimiter at edges', () => {
        const initialResult = {
            value: '_hello_',
            left: 'prefix',
            right: 'suffix',
            position: 6
        };

        const result = cSplit(initialResult, '_');
        expect(result).toEqual([
            {
                value: '',
                position: 6,
                left: 'prefix',
                right: '_hello_suffix'
            },
            {
                value: 'hello',
                position: 7,
                left: 'prefix_',
                right: '_suffix'
            },
            {
                value: '',
                position: 13,
                left: 'prefix_hello_',
                right: 'suffix'
            }
        ]);
    });

    test('splits string into parts preserving left/right context and position', () => {
        const initialResult = {
            value: 'hello|world',
            left: 'start_ ',
            right: ' _end',
            position: 'start_ '.length
        };

        const actual = cSplit(initialResult, '|');

        expect(actual).toEqual([
            {
                value: 'hello',
                position: 7,
                left: 'start_ ',
                right: '|world _end'
            },
            {
                value: 'world',
                position: 13,
                left: 'start_ hello|',
                right: ' _end'
            }
        ]);
    });
});