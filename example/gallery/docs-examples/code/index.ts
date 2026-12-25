import { actionsCode } from './actions';
import { alertDialogCode } from './alert-dialog';
import { autocompleteCode } from './autocomplete';
import { avatarGroupCode } from './avatar-group';
import { badgeCode } from './badge';
import { breadcrumbsCode } from './breadcrumbs';
import { buttonGroupCode } from './button-group';
import { calendarCode } from './calendar';
import { checkboxGroupCode } from './checkbox-group';
import { collectionsCode } from './collections';
import { colorAreaCode } from './color-area';
import { colorFieldCode } from './color-field';
import { colorPickerCode } from './color-picker';
import { colorSliderCode } from './color-slider';
import { colorSwatchCode } from './color-swatch';
import { colorSwatchPickerCode } from './color-swatch-picker';
import { comboBoxCode } from './combo-box';
import { contentCode } from './content';
import { dateFieldCode } from './date-field';
import { datePickerCode } from './date-picker';
import { dateRangePickerCode } from './date-range-picker';
import { disclosureCode } from './disclosure';
import { disclosureGroupCode } from './disclosure-group';
import { drawerCode } from './drawer';
import { dropdownCode } from './dropdown';
import { errorMessageCode } from './error-message';
import { fieldsCode } from './fields';
import { fieldsetCode } from './fieldset';
import { formCode } from './form';
import { kbdCode } from './kbd';
import { linkCode } from './link';
import { listBoxCode } from './list-box';
import { meterCode } from './meter';
import { modalCode } from './modal';
import { numberFieldCode } from './number-field';
import { paginationCode } from './pagination';
import { progressBarCode } from './progress-bar';
import { progressCircleCode } from './progress-circle';
import { rangeCalendarCode } from './range-calendar';
import { sheetCode } from './sheet';
import { tableCode } from './table';
import { timeFieldCode } from './time-field';
import { toggleButtonCode } from './toggle-button';
import { toggleButtonGroupCode } from './toggle-button-group';
import { toolbarCode } from './toolbar';
import { tooltipCode } from './tooltip';

/** Source for catalog previews, keyed by upstream preview ID; written against this package's public API. */
export const exampleCode: Partial<Record<string, string>> = {
  ...actionsCode,
  ...alertDialogCode,
  ...autocompleteCode,
  ...avatarGroupCode,
  ...badgeCode,
  ...breadcrumbsCode,
  ...buttonGroupCode,
  ...calendarCode,
  ...checkboxGroupCode,
  ...collectionsCode,
  ...colorAreaCode,
  ...colorFieldCode,
  ...colorPickerCode,
  ...colorSliderCode,
  ...colorSwatchCode,
  ...colorSwatchPickerCode,
  ...comboBoxCode,
  ...contentCode,
  ...dateFieldCode,
  ...datePickerCode,
  ...dateRangePickerCode,
  ...disclosureCode,
  ...disclosureGroupCode,
  ...drawerCode,
  ...dropdownCode,
  ...errorMessageCode,
  ...fieldsCode,
  ...fieldsetCode,
  ...formCode,
  ...kbdCode,
  ...linkCode,
  ...listBoxCode,
  ...meterCode,
  ...modalCode,
  ...numberFieldCode,
  ...paginationCode,
  ...progressBarCode,
  ...progressCircleCode,
  ...rangeCalendarCode,
  ...sheetCode,
  ...tableCode,
  ...timeFieldCode,
  ...toggleButtonCode,
  ...toggleButtonGroupCode,
  ...toolbarCode,
  ...tooltipCode,
};
