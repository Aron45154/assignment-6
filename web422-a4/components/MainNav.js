// // // import { useState } from 'react';
// // // import {
// // //   Navbar,
// // //   Nav,
// // //   Form,
// // //   FormControl,
// // //   Button,
// // //   NavDropdown,
// // // } from 'react-bootstrap';
// // // import Link from 'next/link';
// // // import { useRouter } from 'next/router';
// // // import { useAtom } from 'jotai';
// // // import { searchHistoryAtom } from '@/store';

// // // export default function MainNav() {
// // //   const [searchField, setSearchField] = useState('');
// // //   const [isExpanded, setIsExpanded] = useState(false);
// // //   const router = useRouter();

// // //   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom); // ✅ atom

// // //   const submitForm = (e) => {
// // //     e.preventDefault();
// // //     if (searchField.trim()) {
// // //       const queryString = `title=true&q=${searchField}`;
// // //       router.push(`/artwork?${queryString}`);
// // //       setSearchHistory((current) => [...current, queryString]); // ✅ add to atom
// // //       setSearchField('');
// // //       setIsExpanded(false);
// // //     }
// // //   };

// // //   return (
// // //     <>
// // //       <Navbar expanded={isExpanded} expand="lg" className="fixed-top navbar-dark bg-primary">
// // //         <Navbar.Brand>MTP</Navbar.Brand>
// // //         <Navbar.Toggle
// // //           aria-controls="navbar-nav"
// // //           onClick={() => setIsExpanded(!isExpanded)}
// // //         />
// // //         <Navbar.Collapse id="navbar-nav">
// // //           <Nav className="me-auto">
// // //             <Link href="/" passHref legacyBehavior>
// // //               <Nav.Link
// // //                 active={router.pathname === '/'}
// // //                 onClick={() => setIsExpanded(false)}
// // //               >
// // //                 Home
// // //               </Nav.Link>
// // //             </Link>
// // //             <Link href="/search" passHref legacyBehavior>
// // //               <Nav.Link
// // //                 active={router.pathname === '/search'}
// // //                 onClick={() => setIsExpanded(false)}
// // //               >
// // //                 Advanced Search
// // //               </Nav.Link>
// // //             </Link>
// // //           </Nav>
// // //           &nbsp;
// // //           <Form className="d-flex" onSubmit={submitForm}>
// // //             <FormControl
// // //               type="text"
// // //               placeholder="Search"
// // //               className="me-2"
// // //               value={searchField}
// // //               onChange={(e) => setSearchField(e.target.value)}
// // //             />
// // //             <Button variant="light" type="submit">
// // //               Search
// // //             </Button>
// // //           </Form>
// // //           &nbsp;
// // //           <Nav>
// // //             <NavDropdown title="User Name" id="basic-nav-dropdown">
// // //               <Link href="/favourites" passHref legacyBehavior>
// // //                 <NavDropdown.Item
// // //                   active={router.pathname === '/favourites'}
// // //                   onClick={() => setIsExpanded(false)}
// // //                 >
// // //                   Favourites
// // //                 </NavDropdown.Item>
// // //               </Link>
// // //               <Link href="/history" passHref legacyBehavior>
// // //                 <NavDropdown.Item
// // //                   active={router.pathname === '/history'}
// // //                   onClick={() => setIsExpanded(false)}
// // //                 >
// // //                   Search History
// // //                 </NavDropdown.Item>
// // //               </Link>
// // //             </NavDropdown>
// // //           </Nav>
// // //         </Navbar.Collapse>
// // //       </Navbar>
// // //       <br />
// // //       <br />
// // //     </>
// // //   );
// // // }


// // import { useState } from 'react';
// // import {
// //   Navbar,
// //   Nav,
// //   Form,
// //   FormControl,
// //   Button,
// //   NavDropdown,
// // } from 'react-bootstrap';
// // import Link from 'next/link';
// // import { useRouter } from 'next/router';
// // import { useAtom } from 'jotai';
// // import { searchHistoryAtom } from '@/store';
// // import { addToHistory } from '@/lib/userData'; // ✅ NEW

// // export default function MainNav() {
// //   const [searchField, setSearchField] = useState('');
// //   const [isExpanded, setIsExpanded] = useState(false);
// //   const router = useRouter();

// //   const [, setSearchHistory] = useAtom(searchHistoryAtom); // ✅ no need to read value here

// //   // ✅ Make async so it works with API
// //   async function submitForm(e) {
// //     e.preventDefault();
// //     if (searchField.trim()) {
// //       const queryString = `title=true&q=${searchField}`;

// //       // ✅ Save to API & update atom
// //       setSearchHistory(await addToHistory(queryString));

// //       router.push(`/artwork?${queryString}`);
// //       setSearchField('');
// //       setIsExpanded(false);
// //     }
// //   }

// //   return (
// //     <>
// //       <Navbar expanded={isExpanded} expand="lg" className="fixed-top navbar-dark bg-primary">
// //         <Navbar.Brand>MTP</Navbar.Brand>
// //         <Navbar.Toggle
// //           aria-controls="navbar-nav"
// //           onClick={() => setIsExpanded(!isExpanded)}
// //         />
// //         <Navbar.Collapse id="navbar-nav">
// //           <Nav className="me-auto">
// //             <Link href="/" passHref legacyBehavior>
// //               <Nav.Link
// //                 active={router.pathname === '/'}
// //                 onClick={() => setIsExpanded(false)}
// //               >
// //                 Home
// //               </Nav.Link>
// //             </Link>
// //             <Link href="/search" passHref legacyBehavior>
// //               <Nav.Link
// //                 active={router.pathname === '/search'}
// //                 onClick={() => setIsExpanded(false)}
// //               >
// //                 Advanced Search
// //               </Nav.Link>
// //             </Link>
// //           </Nav>
// //           &nbsp;
// //           <Form className="d-flex" onSubmit={submitForm}>
// //             <FormControl
// //               type="text"
// //               placeholder="Search"
// //               className="me-2"
// //               value={searchField}
// //               onChange={(e) => setSearchField(e.target.value)}
// //             />
// //             <Button variant="light" type="submit">
// //               Search
// //             </Button>
// //           </Form>
// //           &nbsp;
// //           <Nav>
// //             <NavDropdown title="User Name" id="basic-nav-dropdown">
// //               <Link href="/favourites" passHref legacyBehavior>
// //                 <NavDropdown.Item
// //                   active={router.pathname === '/favourites'}
// //                   onClick={() => setIsExpanded(false)}
// //                 >
// //                   Favourites
// //                 </NavDropdown.Item>
// //               </Link>
// //               <Link href="/history" passHref legacyBehavior>
// //                 <NavDropdown.Item
// //                   active={router.pathname === '/history'}
// //                   onClick={() => setIsExpanded(false)}
// //                 >
// //                   Search History
// //                 </NavDropdown.Item>
// //               </Link>
// //             </NavDropdown>
// //           </Nav>
// //         </Navbar.Collapse>
// //       </Navbar>
// //       <br />
// //       <br />
// //     </>
// //   );
// // }
// import { useState, useEffect } from 'react';
// import {
//   Navbar,
//   Nav,
//   Form,
//   FormControl,
//   Button,
//   NavDropdown,
// } from 'react-bootstrap';
// import Link from 'next/link';
// import { useRouter } from 'next/router';
// import { useAtom } from 'jotai';
// import { searchHistoryAtom } from '@/store';
// import { addToHistory } from '@/lib/userData';
// import { readToken, removeToken } from '@/lib/authenticate';

// export default function MainNav() {
//   const [searchField, setSearchField] = useState('');
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [token, setToken] = useState(null);
//   const [userName, setUserName] = useState('');
//   const router = useRouter();

//   const [, setSearchHistory] = useAtom(searchHistoryAtom);

//   // 🔄 Re-read token after mount and on every route change
//   useEffect(() => {
//     const t = readToken();
//     setToken(t);
//     setUserName(t?.userName || '');
//   }, [router.asPath]);

//   async function submitForm(e) {
//     e.preventDefault();
//     const q = searchField.trim();
//     if (!q) return;

//     const queryString = `title=true&q=${q}`;
//     setSearchHistory(await addToHistory(queryString));

//     router.push(`/artwork?${queryString}`);
//     setSearchField('');
//     setIsExpanded(false);
//   }

//   function logout() {
//     removeToken();
//     setIsExpanded(false);
//     router.push('/login');
//   }

//   return (
//     <>
//       <Navbar
//         expanded={isExpanded}
//         expand="lg"
//         className="fixed-top navbar-dark bg-primary"
//       >
//         <Navbar.Brand>MTP</Navbar.Brand>
//         <Navbar.Toggle
//           aria-controls="navbar-nav"
//           onClick={() => setIsExpanded(!isExpanded)}
//         />
//         <Navbar.Collapse id="navbar-nav">
//           <Nav className="me-auto">
//             <Nav.Link
//               as={Link}
//               href="/"
//               active={router.pathname === '/'}
//               onClick={() => setIsExpanded(false)}
//             >
//               Home
//             </Nav.Link>

//             {token && (
//               <Nav.Link
//                 as={Link}
//                 href="/search"
//                 active={router.pathname === '/search'}
//                 onClick={() => setIsExpanded(false)}
//               >
//                 Advanced Search
//               </Nav.Link>
//             )}
//           </Nav>

//           {token && (
//             <>
//               &nbsp;
//               <Form className="d-flex" onSubmit={submitForm}>
//                 <FormControl
//                   type="text"
//                   placeholder="Search"
//                   className="me-2"
//                   value={searchField}
//                   onChange={(e) => setSearchField(e.target.value)}
//                 />
//                 <Button variant="light" type="submit">
//                   Search
//                 </Button>
//               </Form>
//             </>
//           )}

//           &nbsp;
//           <Nav>
//             {token ? (
//               <NavDropdown title={userName || 'User'} id="basic-nav-dropdown">
//                 <NavDropdown.Item
//                   as={Link}
//                   href="/favourites"
//                   active={router.pathname === '/favourites'}
//                   onClick={() => setIsExpanded(false)}
//                 >
//                   Favourites
//                 </NavDropdown.Item>
//                 <NavDropdown.Item
//                   as={Link}
//                   href="/history"
//                   active={router.pathname === '/history'}
//                   onClick={() => setIsExpanded(false)}
//                 >
//                   Search History
//                 </NavDropdown.Item>
//                 <NavDropdown.Divider />
//                 <NavDropdown.Item onClick={logout}>
//                   Logout
//                 </NavDropdown.Item>
//               </NavDropdown>
//             ) : (
//               <>
//                 <Nav.Link
//                   as={Link}
//                   href="/register"
//                   active={router.pathname === '/register'}
//                   onClick={() => setIsExpanded(false)}
//                 >
//                   Register
//                 </Nav.Link>
//                 <Nav.Link
//                   as={Link}
//                   href="/login"
//                   active={router.pathname === '/login'}
//                   onClick={() => setIsExpanded(false)}
//                 >
//                   Login
//                 </Nav.Link>
//               </>
//             )}
//           </Nav>
//         </Navbar.Collapse>
//       </Navbar>
//       <br />
//       <br />
//     </>
//   );
// }



import { useState, useEffect } from 'react';
import {
  Navbar,
  Nav,
  Form,
  FormControl,
  Button,
  NavDropdown,
} from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { addToHistory } from '@/lib/userData';
import { readToken, removeToken } from '@/lib/authenticate';

export default function MainNav() {
  const [searchField, setSearchField] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [token, setToken] = useState(null);
  const [userName, setUserName] = useState('');
  const router = useRouter();

  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  // re-read token after mount and on every route change
  useEffect(() => {
    const t = readToken();
    setToken(t);
    setUserName(t?.userName || '');
  }, [router.asPath]);

  async function submitForm(e) {
    e.preventDefault();
    const q = searchField.trim();
    if (!q) return;

    const queryString = `title=true&q=${q}`;
    setSearchHistory(await addToHistory(queryString));

    router.push(`/artwork?${queryString}`);
    setSearchField('');
    setIsExpanded(false);
  }

  function logout() {
    removeToken();
    setIsExpanded(false);
    router.push('/login');
  }

  return (
    <>
      <Navbar expanded={isExpanded} expand="lg" className="fixed-top navbar-dark bg-primary">
        <Navbar.Brand>MTP</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" onClick={() => setIsExpanded(!isExpanded)} />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/" active={router.pathname === '/'} onClick={() => setIsExpanded(false)}>
              Home
            </Nav.Link>
            {token && (
              <Nav.Link as={Link} href="/search" active={router.pathname === '/search'} onClick={() => setIsExpanded(false)}>
                Advanced Search
              </Nav.Link>
            )}
          </Nav>

          {token && (
            <>
              &nbsp;
              <Form className="d-flex" onSubmit={submitForm}>
                <FormControl
                  type="text"
                  placeholder="Search"
                  className="me-2"
                  value={searchField}
                  onChange={(e) => setSearchField(e.target.value)}
                />
                <Button variant="light" type="submit">Search</Button>
              </Form>
            </>
          )}

          &nbsp;
          <Nav>
            {token ? (
              <NavDropdown title={userName || 'User'} id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} href="/favourites" active={router.pathname === '/favourites'} onClick={() => setIsExpanded(false)}>
                  Favourites
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} href="/history" active={router.pathname === '/history'} onClick={() => setIsExpanded(false)}>
                  Search History
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={Link} href="/register" active={router.pathname === '/register'} onClick={() => setIsExpanded(false)}>
                  Register
                </Nav.Link>
                <Nav.Link as={Link} href="/login" active={router.pathname === '/login'} onClick={() => setIsExpanded(false)}>
                  Login
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>
      <br />
      <br />
    </>
  );
}
