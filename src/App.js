import React from "react";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import "antd/dist/reset.css";
import "bootstrap/dist/css/bootstrap.min.css";
import store from "./redux/store";
import AppLayout from "./components/AppLayout";

const antTheme = {
  token: {
    colorPrimary: "#3b82f6",
    borderRadius: 10,
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    colorBgContainer: "#ffffff",
  },
};

const App = () => (
  <Provider store={store}>
    <ConfigProvider theme={antTheme}>
      <AppLayout />
    </ConfigProvider>
  </Provider>
);

export default App;