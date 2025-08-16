import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

function App() {
  return (
    <div>
      <h1>Welcome to My TSX App</h1>
      <Greeting name="Denny" />
      <Counter />
    </div>
  );
}

export default App;
