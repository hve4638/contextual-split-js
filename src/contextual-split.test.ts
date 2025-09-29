import { cSplit, cTrim, cTrimLeft, cTrimRight } from '.';

describe('cSplit', () => {
    it('should split string by delimiter and track positions', () => {
        const result = cSplit('hello,world,test', ',');
        expect(result).toEqual([
            { value: 'hello', position: 0, left: '', right: ',world,test' },
            { value: 'world', position: 'hello,'.length, left: 'hello,', right: ',test' },
            { value: 'test', position: 'hello,world,'.length, left: 'hello,world,', right: '' }
        ]);
    });

    it('should handle empty parts', () => {
        const result = cSplit('hello,,world', ',');
        expect(result).toEqual([
            { value: 'hello', position: 0, left: '', right: ',,world' },
            { value: '', position: 'hello,'.length, left: 'hello,', right: ',world' },
            { value: 'world', position: 'hello,,'.length, left: 'hello,,', right: '' }
        ]);
    });

    it('should handle delimiter at start', () => {
        const result = cSplit(',hello,world', ',');
        expect(result).toEqual([
            { value: '', position: 0, left: '', right: ',hello,world' },
            { value: 'hello', position: ','.length, left: ',', right: ',world' },
            { value: 'world', position: ',hello,'.length, left: ',hello,', right: '' }
        ]);
    });

    it('should handle delimiter at end', () => {
        const result = cSplit('hello,world,', ',');
        expect(result).toEqual([
            { value: 'hello', position: 0, left: '', right: ',world,' },
            { value: 'world', position: 'hello,'.length, left: 'hello,', right: ',' },
            { value: '', position: 'hello,world,'.length, left: 'hello,world,', right: '' }
        ]);
    });

    it('should handle no delimiter found', () => {
        const result = cSplit('hello world', ',');
        expect(result).toEqual([
            { value: 'hello world', position: 0, left: '', right: '' }
        ]);
    });

    it('should handle empty string', () => {
        const result = cSplit('', ',');
        expect(result).toEqual([
            { value: '', position: 0, left: '', right: '' }
        ]);
    });

    it('should handle multi-character delimiter', () => {
        const result = cSplit('hello::world::test', '::');
        expect(result).toEqual([
            { value: 'hello', position: 0, left: '', right: '::world::test' },
            { value: 'world', position: 'hello::'.length, left: 'hello::', right: '::test' },
            { value: 'test', position: 'hello::world::'.length, left: 'hello::world::', right: '' }
        ]);
    });

    it('should handle single character string', () => {
        const result = cSplit('a', ',');
        expect(result).toEqual([
            { value: 'a', position: 0, left: '', right: '' }
        ]);
    });
});