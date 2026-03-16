// import React, { useState } from 'react'
// import styles from "./styles/Register.module.css"
// import { TbAccessibleFilled } from "react-icons/tb";
// import photo from "../assets/chris-lee-70l1tDAI6rM-unsplash 1 (1).png"

// import { WiAlien } from "react-icons/wi";
// const Ragister = () => {
//   const [name,setName] = useState("")
//   const [email, setEmail]=useState("")
//    const [Password, setPassword]=useState("")
//   const hadleSudmit=(e)=>{
//     e.preventDefault()
//     console.log(name);
//     console.log(email)
//     console.log(Password);
    
//   }
  
// const handleNameChange = (e)=>{
// setName(e.target.value)
// }
// const handleEmailChange=(e)=>{
//   setEmail(e.target.value)
// }
// const handlePasswordChange=(e)=>{
//    setPassword(e.target.value)
// }
//     return (
//  <form className={styles.form} onSubmit={hadleSudmit} >
//         <h1 className={styles.h1}> Get started Now</h1>
//         <label htmlFor="">Name</label>
//         <input className={styles.input} type="text" placeholder='Enter your name' onChange={handleNameChange} />
//         <label htmlFor="">Email address</label>
//         <input className={styles.input1} type="text" placeholder='Enter your email' onChange={handleEmailChange}/>
//         <label htmlFor="">Password</label>
//         <input className={styles.input2} type="text"placeholder='Name'onChange={handlePasswordChange} />
//         <button className={styles.button} type='submit'>signup</button>
        
        
//         < form className={styles.form1} >
//           <FcGoogle />
//           <h4>Sign in with Google</h4>
//           <FaApple />
//           <h4>Sign in with Apple</h4>
//         </form>
//       <img calassName={styles.img} src={photo} alt="photo" />

//     </form>
   
//    )
// }

// export default Ragister