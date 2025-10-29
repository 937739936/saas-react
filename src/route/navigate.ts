import { type NavigateFunction } from 'react-router-dom';

export let navigate: NavigateFunction;

export const initNavigate = (nav: NavigateFunction) => {
  navigate = nav;
};
