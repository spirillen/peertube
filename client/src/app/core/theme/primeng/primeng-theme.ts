import autocomplete from './autocomplete'
import base from './base'
import checkbox from './checkbox'
import chip from './chip'
import datepicker from './datepicker'
import inputchips from './inputchips'
import inputtext from './inputtext'
import multiselect from './multiselect'
import select from './select'
import toast from './toast'

export const PTPrimeTheme = {
  ...base,

  components: {
    select,
    inputchips,
    chip,
    datepicker,
    inputtext,
    toast,
    autocomplete,
    multiselect,
    checkbox
  }
}
