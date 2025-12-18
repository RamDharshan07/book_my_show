import React from 'react';

const Header = () => {
  const navItems = [
    'Movies',
    'Stream',
    'Events',
    'Plays',
    'Sports',
    'Activities',
    'ListYourShow',
    'Corporates',
    'Offers',
    'Gift Cards'
  ];

  return (
    <header className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">
          BookMyShow
        </div>
        <nav className="flex space-x-4">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-gray-300 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;