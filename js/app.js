const incBtn = document.querySelector(".inc");
const resetBtn = document.querySelector(".reset");
const decBtn = document.querySelector(".dec");
const counter = document.querySelector(".counter");
import {
  counterIncrement,
  counterDecrement,
  counterReset,
} from "../Redux/actionTypes.js";
import {
  incrementAction,
  decrementAction,
  resetAction,
} from "../Redux/actionCreator.js";

const counterReducer = (state = 0, action) => {
  switch (action.type) {
    case counterIncrement: {
      return state + 1;
    }
    case counterDecrement: {
      return state - 1;
    }
    case counterReset: {
      return state - state;
    }
    default: {
      return state;
    }
  }
};

const store = Redux.createStore(counterReducer);
console.log(store);

incBtn.addEventListener("click", () => {
  store.dispatch(incrementAction());
  counter.innerHTML = store.getState();
});
decBtn.addEventListener("click", () => {
  store.dispatch(decrementAction());
  counter.innerHTML = store.getState();
});
resetBtn.addEventListener("click", () => {
  store.dispatch(resetAction());
  counter.innerHTML = store.getState();
});
