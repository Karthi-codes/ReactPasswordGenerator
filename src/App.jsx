import { useEffect, useState } from 'react'
import './App.css'
import box from './assets/hero.png'

function App () {
  const [password, setPassword] = useState(8)

  let [result, setResult] = useState('')

  const [lowercase, setLowercase] = useState(true)
  const [uppercase, setUppercase] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)

  const generatepassword = () => {
    let charset = ''

    if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

    if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz'

    if (numbers) charset += '0123456789'

    if (symbols) charset += '!@#$%^&*()_+='

    let generatepassword = ''

    for (let i = 0; i < password; i++) {

      let randomindex = Math.floor(Math.random() * charset.length)

      generatepassword += charset[randomindex]

      setResult(generatepassword)
    }

  }

  function copypassword(){

   if(!result){
      alert("Choose a Method !!")
      return
   }

    alert("Your password is Copied",result)
    navigator.clipboard.writeText(result)
  }

  return (
    <div className='container'>
      <div>
        <h1>Password Generator</h1>

        <div className='box'>
          <input
            type='number'
            value={password}
            onChange={e => setPassword(parseInt(e.target.value))}
            id='input'
            placeholder='Enter Password Length'
          />

          <div className='options'>
            <label htmlFor='number'>
              <input
                type='checkbox'
                checked={lowercase}
                onChange={e => setLowercase(e.target.checked)}
                id='number'
                name='number'
              />
              Include Lowercase
            </label>

            <label htmlFor='symbol'>
              <input
                type='checkbox'
                checked={uppercase}
                onChange={e => setUppercase(e.target.checked)}
                id='symbol'
                name='symbol'
              />
              Include Uppercase
            </label>

            <label htmlFor='upper'>
              <input
                type='checkbox'
                checked={numbers}
                onChange={e => setNumbers(e.target.checked)}
                id='upper'
                name='uppercase'
              />
              Include Numbers
            </label>

            <label htmlFor='lower'>
              <input
                type='checkbox'
                checked={symbols}
                onChange={e => setSymbols(e.target.checked)}
                id='lower'
                name='lowercase'
              />
              Include Symbols
            </label>
          </div>

          <button onClick={generatepassword}>Generate Password</button>
          {/* <button>Copy</button> */}
        </div>

        <div className='password-box'>
          <p>Your Password is : {result}</p>
          <button onClick={copypassword} className='copybtn'>Copy Password</button>
        </div>
      </div>
    </div>
  )
}

export default App
