import React from 'react';

const Header = () => {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 9 && currentHour < 21;
  const hoursUntilOpen = isOpen ? 0 : currentHour < 9 ? 9 - currentHour : 33 - currentHour;

  return (
    <header className="header">
      <h1>Библиотека "Читай-Город"</h1>
      <p>Время работы: 9:00–21:00</p>
      {!isOpen && (
        <p className="closed-message">Откроется через {hoursUntilOpen} часов</p>
      )}
    </header>
  );
};

export default Header;