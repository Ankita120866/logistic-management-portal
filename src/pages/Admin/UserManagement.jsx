// // src/Pages/Admin/UserManagement.jsx
// import React, { useState } from "react";

// function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [newUser, setNewUser] = useState({ name: "", role: "" });
//   const [showModal, setShowModal] = useState(false);

//   const handleChange = (e) => {
//     setNewUser({ ...newUser, [e.target.name]: e.target.value });
//   };

//   const addUser = () => {
//     setUsers([...users, newUser]);
//     setNewUser({ name: "", role: "" });
//     setShowModal(false);
//   };

  
//   //   useEffect(() => {
//   //   async function fetchData() {
//   //     try {
//   //       const res = await fetch("http://localhost:3000/shipments/user", {
//   //         method: "POST"
//   //         body
//   //       });
//   //       const data = await res.json();
//   //       console.log(data);
//   //     } catch (error) {
//   //       console.error("Error fetching data:", error);
//   //     }
//   //   }
//   //   fetchData();
//   // }, []);

//   return (
//     <div>
//       <h3>User Management</h3>
//       <button className="btn btn-primary my-2" onClick={() => setShowModal(true)}>Add User</button>

//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Name</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user, idx) => (
//             <tr key={idx}>
//               <td>{user.name}</td>
//               <td>{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show fade d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Add New User</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//               </div>
//               <div className="modal-body">
//                 <div className="mb-3">
//                   <label className="form-label">Name</label>
//                   <input type="text" className="form-control" name="name" value={newUser.name} onChange={handleChange} />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Role</label>
//                   <select className="form-select" name="role" value={newUser.role} onChange={handleChange}>
//                     <option value="">Select</option>
//                     <option value="Warehouse Manager">Warehouse Manager</option>
//                     <option value="Delivery Staff">Delivery Staff</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="modal-footer">
//                 <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
//                 <button type="button" className="btn btn-success" onClick={addUser}>Add</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default UserManagement;

// src/Pages/Admin/UserManagement.jsx
// import React, { useState } from "react";

// function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [newUser, setNewUser] = useState({ name: "", role: "" });
//   const [showModal, setShowModal] = useState(false);

//   const handleChange = (e) => {
//     setNewUser({ ...newUser, [e.target.name]: e.target.value });
//   };

//   const addUser = () => {
//     setUsers([...users, newUser]);
//     setNewUser({ name: "", role: "" });
//     setShowModal(false);
//   };
 
//   const handleSubmit=(e)=>{
//     e.preventDefault();
    
//     useEffect(() => {
//     async function fetchData() {
//       try {
//         const res = await fetch("http://localhost:3000/shipments", {
//           method: "GET"
//         });
//         const data = await res.json();
//         console.log(data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     }
//     fetchData();
//   }, []);

    
//   }


//   return (
//     <div>
//       <h3>User Management</h3>
//       <button className="btn btn-primary my-2" onClick={() => setShowModal(true)}>Add User</button>

//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Name</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user, idx) => (
//             <tr key={idx}>
//               <td>{user.name}</td>
//               <td>{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show fade d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Add New User</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//               </div>
//               <div className="modal-body">
//                 <form onSubmit={handleSubmit(e)}>
//                 <div className="mb-3">
//                   <label className="form-label">Name</label>
//                   <input type="text" className="form-control" name="name" value={newUser.name} onChange={handleChange} />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Role</label>
//                   <select className="form-select" name="role" value={newUser.role} onChange={handleChange}>
//                     <option value="">Select</option>
//                     <option value="Warehouse Manager">Warehouse Manager</option>
//                     <option value="Delivery Staff">Delivery Staff</option>
//                   </select>
//                 </div>
//                 </form>
//               </div>
//               <div className="modal-footer">
//                 <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
//                 <button type="button" className="btn btn-success" onClick={addUser}>Add</button>
//               </div>

//             </div>
         
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default UserManagement;

// import React, { useState, useEffect } from "react";

// function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [newUser, setNewUser] = useState({ username: "", type: "" });
//   const [showModal, setShowModal] = useState(false);

//   // Fetch users from backend on mount
//   useEffect(() => {
//     async function fetchUsers() {
//       try {
//         const res = await fetch("http://localhost:3000/users", {
//           method: "GET",
//         });
//         const data = await res.json();
//         setUsers(data);
//       } catch (error) {
//         console.error("Error fetching users:", error);
//       }
//     }
//     fetchUsers();
//   }, []);

//   // Handle input changes
//   const handleChange = (e) => {
//     setNewUser({ ...newUser, [e.target.name]: e.target.value });
//   };

//   // Submit form → save user in backend
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:3000/shipments/user", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(newUser),
//       });

//       const savedUser = await res.json();
//       setUsers([...users, savedUser]); // update state
//       setNewUser({ name: "", role: "" });
//       setShowModal(false);
//     } catch (error) {
//       console.error("Error adding user:", error);
//     }
//   };

//   return (
//     <div>
//       <h3>User Management</h3>
//       <button
//         className="btn btn-primary my-2"
//         onClick={() => setShowModal(true)}
//       >
//         Add User
//       </button>

//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Name</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user, idx) => (
//             <tr key={idx}>
//               <td>{user.name}</td>
//               <td>{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show fade d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Add New User</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <form onSubmit={handleSubmit}>
//                   <div className="mb-3">
//                     <label className="form-label">Name</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="name"
//                       value={newUser.name}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Role</label>
//                     <select
//                       className="form-select"
//                       name="role"
//                       value={newUser.role}
//                       onChange={handleChange}
//                       required
//                     >
//                       <option value="">Select</option>
//                       <option value="Warehouse Manager">Warehouse Manager</option>
//                       <option value="Delivery Staff">Delivery Staff</option>
//                     </select>
//                   </div>

//                   <div className="modal-footer">
//                     <button
//                       type="button"
//                       className="btn btn-secondary"
//                       onClick={() => setShowModal(false)}
//                     >
//                       Cancel
//                     </button>
//                     <button type="submit" className="btn btn-success">
//                       Add
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default UserManagement;

// import React, { useState, useEffect } from "react";

// function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [newUser, setNewUser] = useState({ username: "", type: "" });
//   const [showModal, setShowModal] = useState(false);

//   // Fetch users from backend on mount
//   useEffect(() => {
//     async function fetchUsers() {
//       try {
//         const res = await fetch("http://localhost:3000/users", {
//           method: "GET",
//         });
//         const data = await res.json();
//         setUsers(data);
//       } catch (error) {
//         console.error("Error fetching users:", error);
//       }
//     }
//     fetchUsers();
//   }, []);

//   // Handle input changes
//   const handleChange = (e) => {
//     setNewUser({ ...newUser, [e.target.name]: e.target.value });
//   };

//   // Submit form → save user in backend
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:3000/shipments/user", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(newUser),
//       });

//       const savedUser = await res.json();
//       setUsers([...users, savedUser]); // update state
//       setNewUser({ username: "", type: "" });
//       setShowModal(false);
//     } catch (error) {
//       console.error("Error adding user:", error);
//     }
//   };

//   return (
//     <div>
//       <h3>User Management</h3>
//       <button
//         className="btn btn-primary my-2"
//         onClick={() => setShowModal(true)}
//       >
//         Add User
//       </button>

//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Username</th>
//             <th>Type</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user, idx) => (
//             <tr key={idx}>
//               <td>{user.username}</td>
//               <td>{user.type}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show fade d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Add New User</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <form onSubmit={handleSubmit()}>
//                   <div className="mb-3">
//                     <label className="form-label">Username</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="username"
//                       value={newUser.username}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Type</label>
//                     <select
//                       className="form-select"
//                       name="type"
//                       value={newUser.type}
//                       onChange={handleChange}
//                       required
//                     >
//                       <option value="">Select</option>
//                       <option value="Warehouse manager">Warehouse Manager</option>
//                       <option value="delivery staff">Delivery Staff</option>
//                     </select>
//                   </div>

//                   <div className="modal-footer">
//                     <button
//                       type="button"
//                       className="btn btn-secondary"
//                       onClick={() => setShowModal(false)}
//                     >
//                       Cancel
//                     </button>
//                     <button type="submit" className="btn btn-success">
//                       Add
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default UserManagement;
import React, { useState, useEffect } from "react";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", role: "" });
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Load from localStorage first, then fetch backend if empty
  useEffect(() => {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      async function fetchUsers() {
        try {
          const res = await fetch("http://localhost:3000/users", {
            method: "GET",
          });
          const data = await res.json();
          setUsers(data);
        } catch (error) {
          console.error("Error fetching users:", error);
        }
      }
      fetchUsers();
    }
  }, []);

  // ✅ Save to localStorage whenever users change
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  // Handle input changes
  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  // Submit form → save or update user
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // ✅ Update existing user
        const updatedUser = { ...newUser };
        const updatedList = [...users];
        updatedList[editIndex] = updatedUser;
        setUsers(updatedList);

        setIsEditing(false);
        setEditIndex(null);
      } else {
        // ✅ Add new user
        const res = await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        });

        let savedUser;
        try {
          savedUser = await res.json();
        } catch {
          savedUser = { ...newUser, id: Date.now() };
        }

        setUsers((prev) => [...prev, savedUser]);
      }

      setNewUser({ name: "", role: "" });
      setShowModal(false);
    } catch (error) {
      console.error("Error adding/updating user:", error);
    }
  };

  // Edit user
  const handleEdit = (index) => {
    setNewUser(users[index]);
    setEditIndex(index);
    setIsEditing(true);
    setShowModal(true);
  };

  // Delete user
  const handleDelete = (index) => {
    const updatedList = users.filter((_, i) => i !== index);
    setUsers(updatedList);
  };

  return (
    <div className="container mt-4">
      <h3>User Management</h3>
      <button
        className="btn btn-primary my-2"
        onClick={() => {
          setNewUser({ name: "", role: "" });
          setIsEditing(false);
          setShowModal(true);
        }}
      >
        Add User
      </button>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={idx} className="fade-in">
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(idx)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(idx)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {isEditing ? "Edit User" : "Add New User"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={newUser.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select
                      className="form-select"
                      name="role"
                      value={newUser.role}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select</option>
                      <option value="Admin">Admin</option>
                      <option value="Warehouse Manager">Warehouse Manager</option>
                      <option value="Delivery Staff">Delivery Staff</option>
                    </select>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-success">
                      {isEditing ? "Update" : "Add"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
