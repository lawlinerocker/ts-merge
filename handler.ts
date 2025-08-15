import { MergeService } from './src/services/merge.service';
import { InputCollection } from './src/types/data-collection';

const sampleInput: InputCollection = {
  collection_1: [5, 7, 9],
  collection_2: [6, 4, 1],
  collection_3: [2, 3, 8],
};

export const handleMerge = (
  input: InputCollection,
): ReturnType<typeof MergeService.merge> => {
  const result = MergeService.merge(input);
  console.log('Merged Result:', result.result);
  return result;
};

void handleMerge(sampleInput);
