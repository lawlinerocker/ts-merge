import { MergeService } from '../services/merge.service';
import { InputCollection } from '../types/data-collection';

describe('MergeService.merge', () => {
  const randArray = (size: number, min = 0, max = 100): number[] =>
    Array.from(
      { length: size },
      () => Math.floor(Math.random() * (max - min + 1)) + min,
    );

  it('should merge sorted arrays correctly', () => {
    const input: InputCollection = {
      collection_1: [5, 7, 9],
      collection_2: [6, 4, 1],
      collection_3: [2, 3, 8],
    };

    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const { result } = MergeService.merge(input);
    expect(result).toEqual(expected);
  });

  it('should handle empty arrays', () => {
    const input: InputCollection = {
      collection_1: [],
      collection_2: [],
      collection_3: [],
    };

    const { result } = MergeService.merge(input);
    expect(result).toEqual([]);
  });

  it('should merge random arrays correctly', () => {
    const collection_1 = randArray(5).sort((a, b) => a - b);
    const collection_2 = randArray(5).sort((a, b) => b - a);
    const collection_3 = randArray(5).sort((a, b) => a - b);

    const input: InputCollection = { collection_1, collection_2, collection_3 };
    const { result } = MergeService.merge(input);

    console.log('Random test arrays:');
    console.log('collection_1:', collection_1);
    console.log('collection_2:', collection_2);
    console.log('collection_3:', collection_3);
    console.log('Merged result:', result);

    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }
  });
});
