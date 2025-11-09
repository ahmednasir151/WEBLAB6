import React from 'react';
import HelloWorld from './HelloWorld';
import ClickCounter from './ClickCounter';
import ItemList from './ItemList';
import UserForm from './UserForm';
import './App.css';

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <HelloWorld />
      <hr />
      <ClickCounter />
      <hr />
      <ItemList />
      <hr />
      <UserForm />
    </div>
  );
}

export default App;