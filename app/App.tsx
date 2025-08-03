import React from 'react';
// Импорт главной навигации, где находятся все экраны
import AppNavigator from './navigation/AppNavigator';

// Главный компонент приложения
export default function App() {
  // Возвращает навигацию — отображается один из экранов
  return <AppNavigator />;
}


