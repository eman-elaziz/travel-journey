export function createStore(initialState) {
  let state = initialState;

  const listeners = new Set();

  function getState() {
    return state;
  }

  function setState(newState) {
    state = {
      ...state,
      ...newState,
    };

    listeners.forEach((listener) => {
      listener(state);
    });
  }

  function subscribe(listener) {
    listeners.add(listener);

    return function unsubscribe() {
      listeners.delete(listener);
    };
  }

  return {
    getState,
    setState,
    subscribe,
  };
}
