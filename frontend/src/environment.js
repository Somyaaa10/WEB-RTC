const IS_DEV = process.env.NODE_ENV !== "production";
const server = process.env.REACT_APP_BACKEND_URL || (IS_DEV ? "http://localhost:8001" : window.location.origin);

export default server;

