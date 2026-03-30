export const INITIAL_FORM_DATA = {
  name:     '',
  surname:  '',
  username: '',
  email:    '',
  password: '',
};
 

export const VALIDATION_RULES = {
  name:     (v) => !v.trim() ? 'Name is required'     : !/^[A-Za-z]+$/.test(v)                                              ? 'Only letters allowed'                    : '',
  surname:  (v) => !v.trim() ? 'Surname is required'  : !/^[A-Za-z]+$/.test(v)                                              ? 'Only letters allowed'                    : '',
  username: (v) => !v.trim() ? 'Username is required' : !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).+$/.test(v)               ? 'Letter + number + symbol required'       : '',
  email:    (v) => !v.trim() ? 'Email is required'    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)                               ? 'Enter a valid email'                     : '',
  password: (v) => !v        ? 'Password is required' : !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(v)   ? 'Must contain upper, lower, number & symbol' : '',
};
 

export const NAME_FIELDS = ['name', 'surname'];
 

export const INPUT_FIELDS = [
  { field: 'username', type: 'text',     label: 'Username', ph: 'Choose a username' },
  { field: 'email',    type: 'email',    label: 'Email',    ph: 'Enter your email'  },
  { field: 'password', type: 'password', label: 'Password', ph: 'Create a password' },
];
 
