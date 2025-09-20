import { useRef } from 'react';
const App = () => {
  const myElementRef = useRef<HTMLInputElement | null>(null);
  const handleShowPassword = () => {
    if (myElementRef.current) {
      // if (myElementRef.current.type === 'password') {
      //   myElementRef.current.type = 'text';
      // } else if (myElementRef.current.type === 'text') {
      //   myElementRef.current.type = 'password';
      // }
      myElementRef.current.type =
        myElementRef.current.type === 'password' ? 'text' : 'password';
    }
  };
  return (
    <div>
      <h2>Enter password</h2>
      <div id="inputBoxContainer">
        <input
          ref={myElementRef}
          type="password"
          name=""
          id="inputBox"
          minLength={8}
          placeholder="right password"
          // onChange={onChangeInputs}
          autoComplete="current-password"
          style={{
            backgroundColor: 'lightblue',
          }}
        />
        <button onClick={handleShowPassword}>show password</button>
      </div>
    </div>
  );
};

export default App;
