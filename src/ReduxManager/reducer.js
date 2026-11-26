const initialState = {
  user: {},
  isAuth: false,
  currentUser: null,
  cartItems: [],
  cartCount: 0,
  cartTotal: 0,
  refreshCart: null,
};

const myReducer = (state = initialState, action) => {
  switch (action.type) {
    case "REGISTER_USER":
      return {
        ...state,
        users: [...state.users, action.payload],
      };

    case "LOGIN_USER":
      return {
        ...state,
        user: action.payload,
        isAuth: true,
      };

    case "SET_USER":
      return {
        ...state,
        currentUser: action.payload
      };

    case "LOGOUT_USER":
      return {
        ...state,
        user: {},
        isAuth: false,
        currentUser: null,
        cartItems: [],
        cartCount: 0,
        cartTotal: 0,
        refreshCart: null,
      };

    case "SET_CART":
      return {
        ...state,
        cartItems: action.payload.item || [],
        cartCount: action.payload.item.length || 0,
        cartTotal: action.payload.grand_total || 0,
      };

    case "REFRESH_CART":
      return {
        ...state,
        refreshCart: action.payload,
      }

    case "ADD_TO_CART": {
      const cart = state.cart || []; //  safety

      const exist = cart.find((item) => item.id === action.payload.id);

      if (exist) {
        return {
          ...state,
          cart: cart.map((item) =>
            item.id === exist.id
              ? { ...item, qty: item.qty + action.payload.qty }
              : item,
          ),
        };
      } else {
        return {
          ...state,
          cart: [...cart, action.payload],
        };
      }
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "INCREASE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty + 1 } : item,
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload && item.qty > 1
            ? { ...item, qty: item.qty - 1 }
            : item,
        ),
      };

    default:
      return state;
  }
};

export default myReducer;
