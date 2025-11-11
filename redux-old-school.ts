/* eslint-disable @typescript-eslint/no-explicit-any */
import { createStore } from "redux";

const initialState = {
  counter: {
    value: 0,
  },
};

const reducer = (state = initialState, action: any) => {
  switch (action.type) {
    case "count/increment": {
      return {
        ...state,
        counter: {
          value: state.counter.value + 1,
        },
      };
    }
    case "count/incrementAmount": {
      return {
        ...state,
        counter: {
          value: state.counter.value + action.payload,
        },
      };
    }
    default: {
      return { ...state };
    }
  }
};

export const store = createStore(reducer);
