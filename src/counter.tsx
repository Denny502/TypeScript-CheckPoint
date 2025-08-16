import React, { Component } from 'react';

/**
 * Step 1: Define an interface for the state
 * Our state only contains `count`, which must be a number
 */
interface CounterState {
  count: number;
}

/**
 * Step 2: Create the class component with typed state
 * Since this component has no props, we pass `{}` as the props type.
 */
class Counter extends Component<{}, CounterState> {
  // Step 3: Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // Step 4: Define method using arrow function syntax
  increment = (): void => {
    // TypeScript enforces `count` as number
    this.setState({ count: this.state.count + 1 });
  };

  // Step 5: Render method (JSX remains same, but state usage is now type-safe)
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
