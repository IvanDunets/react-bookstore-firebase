import React from 'react';

// Створюємо "фейкові" версії компонентів роутера для тесту
export const BrowserRouter = ({ children }) => <div>{children}</div>;
export const Routes = ({ children }) => <div>{children}</div>;
export const Route = ({ children }) => <div>{children}</div>;
export const Link = ({ children, to }) => <a href={to}>{children}</a>;
export const Navigate = () => <div>Navigate</div>;

export default {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
};