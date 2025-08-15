import { InputCollection, ResponseCollection } from '../types/data-collection';

export class MergeService {
  static merge(input: InputCollection): ResponseCollection {
    const { collection_1, collection_2, collection_3 } = input;

    const collection2Asc = [...collection_2].reverse();

    const merged: number[] = [];
    let i = 0,
      j = 0,
      k = 0;

    while (
      i < collection_1.length ||
      j < collection2Asc.length ||
      k < collection_3.length
    ) {
      const candidates: { val: number; src: 'i' | 'j' | 'k' }[] = [];

      if (i < collection_1.length)
        candidates.push({ val: collection_1[i], src: 'i' });
      if (j < collection2Asc.length)
        candidates.push({ val: collection2Asc[j], src: 'j' });
      if (k < collection_3.length)
        candidates.push({ val: collection_3[k], src: 'k' });

      let min = candidates[0];
      for (const c of candidates) {
        if (c.val < min.val) min = c;
      }

      merged.push(min.val);

      if (min.src === 'i') i++;
      else if (min.src === 'j') j++;
      else k++;
    }

    return { result: merged };
  }
}
