module.exports = {
    testEnvironment: 'jsdom',
    moduleNameMapper: {
      // Це змушує Jest знаходити react-router-dom, якщо він губиться
      '^react-router-dom$': '<rootDir>/node_modules/react-router-dom',
      // Якщо у тебе є стилі, які заважають тестам
      '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    },
    transform: {
      '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
    },
  };