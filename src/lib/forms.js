// Empty values for the forms.
const today = () => new Date().toISOString().slice(0, 10);

export const blankForm = (fund) => ({ name: '', sector: '', fund, inv: '', post: '', disb: '', date: today(), email: '', profile: 'revenue' });
export const blankUpd = () => ({
  period: 'Q2 FY27',
  files: [],
  rev: '',
  burn: '',
  cash: '',
  head: '',
  val: '',
  hl: [
    ['', ''],
    ['', ''],
    ['', ''],
    ['', ''],
  ],
  note: '',
  miles: {},
  newMile: '',
});
export const blankPf = () => ({ type: 'Follow-on', state: 'Deployed', amt: '', val: '', date: today() });
