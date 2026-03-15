export const userReducer = (state, action) => {
    if (action.type === "setName") {
        return { ...state, name: action.payload };
    }
    else if (action.type === "setEmail") {
        return { ...state, email: action.payload };
    }
    else if (action.type === "setPassword") {
        return { ...state, password: action.payload };
    }
    else if (action.type === "empty") {
        return {
            name: "",
            email: "",
            password: ""
        };
    }
    return state;
};