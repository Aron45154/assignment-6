// // // // import { useAtom } from 'jotai';
// // // // import { favouritesAtom } from '@/store';
// // // // import { Row, Col, Card } from 'react-bootstrap';
// // // // import ArtworkCard from '@/components/ArtworkCard';

// // // // export default function Favourites() {
// // // //   const [favouritesList] = useAtom(favouritesAtom);
// // // //     // console.log("favouritesList in /favourites:", favouritesList);
// // // //   console.log("✅ favouritesList in /favourites:", favouritesList);
  

// // // //   if (favouritesList.length === 0) {
// // // //     return (
// // // //       <Card>
// // // //         <Card.Body>
// // // //           <Card.Text>Nothing Here. Try adding some new artwork to the list.</Card.Text>
// // // //         </Card.Body>
// // // //       </Card>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <Row className="gy-4">
// // // //       {favouritesList.map(objectID => (
// // // //         <Col lg={3} key={objectID}>
// // // //           <ArtworkCard objectID={objectID} />
// // // //         </Col>
// // // //       ))}
// // // //     </Row>
// // // //   );
// // // // }




// // // import { useAtom } from 'jotai';
// // // import { favouritesAtom } from '@/store';
// // // import { Row, Col, Card } from 'react-bootstrap';
// // // import ArtworkCard from '@/components/ArtworkCard';

// // // export default function Favourites() {
// // //   const [favouritesList] = useAtom(favouritesAtom);

// // //   // ✅ If not loaded yet, prevent flicker
// // //   if (!favouritesList) return null;

// // //   if (favouritesList.length === 0) {
// // //     return (
// // //       <Card>
// // //         <Card.Body>
// // //           <Card.Text>
// // //             Nothing Here. Try adding some new artwork to the list.
// // //           </Card.Text>
// // //         </Card.Body>
// // //       </Card>
// // //     );
// // //   }

// // //   return (
// // //     <Row className="gy-4">
// // //       {favouritesList.map((objectID) => (
// // //         <Col lg={3} key={objectID}>
// // //           <ArtworkCard objectID={objectID} />
// // //         </Col>
// // //       ))}
// // //     </Row>
// // //   );
// // // }


// // import { useAtom } from 'jotai';
// // import { favouritesAtom } from '@/store';
// // import { Row, Col, Card, Spinner } from 'react-bootstrap';
// // import ArtworkCard from '@/components/ArtworkCard';

// // export default function Favourites() {
// //   const [favouritesList] = useAtom(favouritesAtom);

// //   // show loader while atoms hydrate
// //   if (favouritesList === undefined) {
// //     return (
// //       <div className="d-flex justify-content-center py-5">
// //         <Spinner animation="border" role="status" />
// //       </div>
// //     );
// //   }

// //   if (favouritesList.length === 0) {
// //     return (
// //       <Card>
// //         <Card.Body>
// //           <Card.Text>Nothing Here. Try adding some new artwork to the list.</Card.Text>
// //         </Card.Body>
// //       </Card>
// //     );
// //   }

// //   return (
// //     <Row className="gy-4">
// //       {favouritesList.map((objectID) => (
// //         <Col lg={3} key={objectID}>
// //           <ArtworkCard objectID={objectID} />
// //         </Col>
// //       ))}
// //     </Row>
// //   );
// // }

// /////////////////////////////////

// import { useAtom } from 'jotai';
// import { favouritesAtom } from '@/store';
// import { Row, Col, Card, Spinner } from 'react-bootstrap';
// import ArtworkCard from '@/components/ArtworkCard';

// export default function Favourites() {
//   const [favouritesList] = useAtom(favouritesAtom);

//   if (favouritesList === undefined) {
//     return (
//       <div className="d-flex justify-content-center py-5">
//         <Spinner animation="border" role="status" />
//       </div>
//     );
//   }

//   if (favouritesList.length === 0) {
//     return (
//       <Card>
//         <Card.Body>
//           <Card.Text>Nothing Here. Try adding some new artwork to the list.</Card.Text>
//         </Card.Body>
//       </Card>
//     );
//   }

//   return (
//     <Row className="gy-4">
//       {favouritesList.map((objectID) => (
//         <Col lg={3} key={objectID}>
//           <ArtworkCard objectID={objectID} />
//         </Col>
//       ))}
//     </Row>
//   );
// }


import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { Row, Col, Card, Spinner } from 'react-bootstrap';
import ArtworkCard from '@/components/ArtworkCard';

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  if (favouritesList === undefined) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  if (!favouritesList || favouritesList.length === 0) {
    return (
      <Card>
        <Card.Body>
          <Card.Text>Nothing Here. Try adding some new artwork to the list.</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Row className="gy-4">
      {favouritesList.map((id) => {
        const numId = Number(id); // convert to number for the Met API / components
        return (
          <Col lg={3} key={id}>
            <ArtworkCard objectID={numId} />
          </Col>
        );
      })}
    </Row>
  );
}
