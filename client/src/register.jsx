// import { useState } from "react";
// import axios from "axios";
// import "./assets/Register.css"; // New CSS file

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setMessageType("");

//     try {
//       const res = await axios.post("http://localhost:5000/register", {
//         name,
//         email,
//         password,
//       });

//       if (res.data.status === "success") {
//         setMessage("Registration Successful!");
//         setMessageType("success");
//         setName("");
//         setEmail("");
//         setPassword("");
//       } else {
//         setMessage(res.data.message || "Registration Failed!");
//         setMessageType("danger");
//       }
//     } catch (error) {
//       console.error(error);
//       setMessage(
//         error.response?.data?.message || "Network error: Could not reach backend"
//       );
//       setMessageType("danger");
//     }
//   };

//   return (
//     <div className="register-container">
//       <div className="register-overlay">
//         <div className="register-card">
//           <h2 className="register-title">Create Your Account</h2>

//           {message && (
//             <div className={`alert alert-${messageType}`} role="alert">
//               {message}
//             </div>
//           )}

//           <form onSubmit={submit}>
//             <div className="form-floating mb-3">
//               <input
//                 type="text"
//                 className="form-control"
//                 id="name"
//                 placeholder="Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//               <label htmlFor="name">Name</label>
//             </div>

//             <div className="form-floating mb-3">
//               <input
//                 type="email"
//                 className="form-control"
//                 id="email"
//                 placeholder="Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//               <label htmlFor="email">Email</label>
//             </div>

//             <div className="form-floating mb-4">
//               <input
//                 type="password"
//                 className="form-control"
//                 id="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <label htmlFor="password">Password</label>
//             </div>

//             <button type="submit" className="btn register-btn w-100">
//               Register
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./assets/Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [registered, setRegistered] = useState(false); // New state

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    try {
      const res = await axios.post("http://localhost:5000/register", {
        name,
        email,
        password,
      });

      if (res.data.status === "success") {
        setMessage("Registration Successful!");
        setMessageType("success");
        setRegistered(true); // Set registered to true
        setName("");
        setEmail("");
        setPassword("");
      } else {
        setMessage(res.data.message || "Registration Failed!");
        setMessageType("danger");
      }
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "Network error: Could not reach backend"
      );
      setMessageType("danger");
    }
  };

  return (
    <div className="register-container">
      <div className="register-overlay">
        <div className="register-card">
          <h2 className="register-title">Create Your Account</h2>

          {message && (
            <div className={`alert alert-${messageType}`} role="alert">
              {message}
            </div>
          )}

          {registered ? (
            <div className="success-message text-center">
              <p>🎉 You have successfully registered!</p>
              <Link to="/login" className="btn go-login-btn">
                Go to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <label htmlFor="name">Name</label>
              </div>

              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label htmlFor="email">Email</label>
              </div>

              <div className="form-floating mb-4">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <label htmlFor="password">Password</label>
              </div>

              <button type="submit" className="btn register-btn w-100">
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;
