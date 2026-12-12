import { actionsCode } from './actions';
import { collectionsCode } from './collections';
import { contentCode } from './content';
import { fieldsCode } from './fields';

/** Source for catalog previews, keyed by upstream preview ID; written against this package's public API. */
export const exampleCode: Partial<Record<string, string>> = {
  ...actionsCode,
  ...collectionsCode,
  ...contentCode,
  ...fieldsCode,
};
