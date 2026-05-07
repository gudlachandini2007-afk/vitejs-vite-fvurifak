import './index.css';

function Navbar({ page, setPage }) {
  const items = ['dashboard', 'links', 'Motivation'];

  return (
    <div className="navbar">
      <h2 className="logo">🛡️ FocusGuard</h2>

      {items.map((item) => (
        <button
          key={item}
          onClick={() => setPage(item)}
          className={page === item ? 'active' : ''}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default Navbar;



// import './index.css';

// function Navbar({ page, setPage }) {
//   const items = ['dashboard', 'links'];

//   return (
//     <div className="navbar">
//       <h2 className="logo">🛡️ FocusGuard</h2>

//       {items.map((item) => (
//         <button
//           key={item}
//           onClick={() => setPage(item)}
//           className={page === item ? 'active' : ''}
//         >
//           {item.toUpperCase()}
//         </button>
//       ))}
//     </div>
//   );
// }

// export default Navbar;
