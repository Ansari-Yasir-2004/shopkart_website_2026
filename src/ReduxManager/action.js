export const registerUser = (user) => {
  return {
    type: "REGISTER_USER",
    payload: user,
  };
};

export const loginUser = (user) => {
  return {
    type: "LOGIN_USER",
    payload: user,
  };
};

export const logoutUser = () => {
  return {
    type: "LOGOUT_USER",
  };
};

export const setUser = (user) => {
  return {
    type: "SET_USER",
    payload: user,
  }
}

export const setCart = (data) => {
  return {
    type: "SET_CART",
    payload: data,
  }
}

export const refreshCart = (time) => {
  return {
    type: "REFRESH_CART",
    payload: time
  }
}

export const addToCart = (product, qty) => {
  return {
    type: "ADD_TO_CART",
    payload: { ...product, qty },
  };
};

export const removeFromCart = (id) => {
  return {
    type: "REMOVE_FROM_CART",
    payload: id,
  };
};

export const increaseQty = (id) => {
  return {
    type: "INCREASE_QTY",
    payload: id,
  };
};

export const decreaseQty = (id) => {
  return {
    type: "DECREASE_QTY",
    payload: id,
  };
};
