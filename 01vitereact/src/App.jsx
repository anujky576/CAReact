import Chai from './Chai.jsx';

function App() {
  const username = 'Anuj';
  return (
    <>
    <Chai />
    <h1>Chai aur React with {username}</h1>
    </>
    //Yaha curly braces me expression likha hai, jo ki React me JSX syntax ka part hai.
    // This is a React component that renders a heading with the username.
    //username is a variable that holds the name of the user.
    // It also includes the Chai component which is imported from another file.
  )
}

export default App;
