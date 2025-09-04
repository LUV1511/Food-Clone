import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function MenuList({ menus, selectedMenu, setSelectedMenu }) {
  return (
    <div className=" border-end p-3 ">
      {/* Heading */}
      <h5 className="mb-3">Menus</h5>

      {/* Menu List */}
      <ul className="nav flex-column flex-sm-row flex-md-column gap-2 overflow-auto">
        {menus.map((menu) => (
          <li
            key={menu.id}
            className={`nav-link text-start text-sm-center text-md-start cursor-pointer ${
              selectedMenu.id === menu.id ? 'active fw-bold bg-secondary text-white rounded' : 'text-dark'
            }`}
            style={{ cursor: 'pointer' }}
            onClick={() => setSelectedMenu(menu)}
          >
            {menu.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuList;
