import { useState, useCallback, useEffect, useRef} from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  /* React > API REFERENCE > HOOKS >
  
  useCallback: useCallback is a React Hook that lets you cache a function definition between re-renders.
  Matlab useCallback function ko memorize karta hai jitna ho sake, ho skta hai poora memorize karle, ya ho skta hai uske parts jo uski memories reuse ho paaye ya thread reuse ho paaye.. wo rakh leta hai.
  
  const cachedFn = useCallback(fn, dependencies)  
  
  dependencies are passed as a array.
  */
 
 // useRef Hook: Kisi bhi cheez/element ka jab reference lena hota hai to useRef aata hai
  const passwordRef = useRef(null);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select(); // passwordRef is used to show user that the text is selected by high lighting it. This is the use of passwordRef here.

    // passwordRef.current?.setSelectionRange(0,5); //---> Selects text from 0 to 5

    // window object is present in the browser. But.. in next js, there is server-side rendering & there is no window object
    window.navigator.clipboard.writeText(password) //---> For copying to clipboard
  }, [password])

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) str += "0123456789";
    if(charAllowed) str += "!@#$%^&*(){}~`+-*/=_";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword /*---->these dependencies (like 'setPassword') are given for optimization, not necessary. Try replacing it by password. Find out Why?*/])

  // passwordGenerator() ---> Wont run like this ---> Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.

  /*
  useEffect: useEffect is a React Hook that lets you synchronize a component with an external system.

  useEffect(setup, dependencies?)
  */

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator]) // ---> inn dependencies mei kuch bhi ched chaad ho to run kardo.

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700">
        <h1 className='text-4xl text-center text-white my-5'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" value={password} className='outline-none w-full py-1 px-1 my-5' placeholder='password' readOnly ref={passwordRef}/>
          <button onClick={copyPasswordToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex item-center gap-x-1">
            <input type="range" min = {6} max={100} value={length} className='cursor-pointer' onChange={(e) => {setLength(e.target.value)}}/>
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={numberAllowed} id="numberInput" 
            onChange={() => {
              setNumberAllowed((prev) => !prev);
            }}/>
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={charAllowed} id="charInput" 
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}/>
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
