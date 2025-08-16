// Import React (still required for JSX in some setups, though modern setups may not need it)
import React from 'react';

/**
 * Step 1: Define an interface to describe the props
 * This enforces that the component must receive a `name` string
 */
interface GreetingProps {
  name: string;
}

/**
 * Step 2: Use React.FC (Function Component) with the props type
 * This provides type-checking and autocompletion for props.
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: Use props with confidence since TypeScript ensures `name` is a string
  return <div>Hello, {name}!</div>;
};

export default Greeting;
// Step 4: Export the component for use in other parts of the application