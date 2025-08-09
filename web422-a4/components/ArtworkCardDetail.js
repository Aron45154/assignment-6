// // import useSWR from 'swr';
// // import Error from 'next/error';
// // import { Card, Button } from 'react-bootstrap';
// // import { useAtom } from 'jotai';
// // import { favouritesAtom } from '@/store';
// // import { useState } from 'react';

// // export default function ArtworkCardDetail({ objectID }) {
// //   const { data, error } = useSWR(
// //     objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null
// //   );

// //   const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
// //   const [showAdded, setShowAdded] = useState(favouritesList.includes(objectID));

// //   const favouritesClicked = () => {
// //     if (showAdded) {
// //       setFavouritesList(current => current.filter(fav => fav !== objectID));
// //       setShowAdded(false);
// //     } else {
// //       setFavouritesList(current => [...current, objectID]);
// //       setShowAdded(true);
// //     }
// //   };

// //   if (error) return <Error statusCode={404} />;
// //   if (!data) return null;

// //   return (
// //     <Card>
// //       {data.primaryImage && (
// //         <Card.Img variant="top" src={data.primaryImage} />
// //       )}
// //       <Card.Body>
// //         <Card.Title>{data.title || "N/A"}</Card.Title>
// //         <Card.Text>
// //           <strong>Date:</strong> {data.objectDate || "N/A"}<br />
// //           <strong>Classification:</strong> {data.classification || "N/A"}<br />
// //           <strong>Medium:</strong> {data.medium || "N/A"}<br /><br />
// //           <strong>Artist:</strong> {data.artistDisplayName || "N/A"}{" "}
// //           {data.artistWikidata_URL && (
// //             <a href={data.artistWikidata_URL} target="_blank" rel="noreferrer">
// //               (wiki)
// //             </a>
// //           )}<br />
// //           <strong>Credit Line:</strong> {data.creditLine || "N/A"}<br />
// //           <strong>Dimensions:</strong> {data.dimensions || "N/A"}
// //         </Card.Text>

// //         <Button
// //           variant={showAdded ? 'primary' : 'outline-primary'}
// //           onClick={favouritesClicked}
// //         >
// //           {showAdded ? '+ Favourite (added)' : '+ Favourite'}
// //         </Button>
// //       </Card.Body>
// //     </Card>
// //   );
// // }
// import useSWR from 'swr';
// import Error from 'next/error';
// import { Card, Button } from 'react-bootstrap';
// import { useAtom } from 'jotai';
// import { favouritesAtom } from '@/store';
// import { useState, useEffect } from 'react';
// import { addToFavourites, removeFromFavourites } from '@/lib/userData';

// export default function ArtworkCardDetail({ objectID }) {
//   const { data, error } = useSWR(
//     objectID
//       ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`
//       : null
//   );

//   const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
//   const [showAdded, setShowAdded] = useState(false);

//   // ✅ Sync local "showAdded" state with the atom list once it's loaded
//   useEffect(() => {
//     setShowAdded(favouritesList?.includes(objectID));
//   }, [favouritesList, objectID]);

//   // ✅ Update favourites via API instead of local-only
//   async function favouritesClicked() {
//     if (showAdded) {
//       setFavouritesList(await removeFromFavourites(objectID));
//     } else {
//       setFavouritesList(await addToFavourites(objectID));
//     }
//   }

//   if (error) return <Error statusCode={404} />;
//   if (!data) return null;

//   return (
//     <Card>
//       {data.primaryImage && (
//         <Card.Img variant="top" src={data.primaryImage} />
//       )}
//       <Card.Body>
//         <Card.Title>{data.title || 'N/A'}</Card.Title>
//         <Card.Text>
//           <strong>Date:</strong> {data.objectDate || 'N/A'}
//           <br />
//           <strong>Classification:</strong> {data.classification || 'N/A'}
//           <br />
//           <strong>Medium:</strong> {data.medium || 'N/A'}
//           <br />
//           <br />
//           <strong>Artist:</strong> {data.artistDisplayName || 'N/A'}{' '}
//           {data.artistWikidata_URL && (
//             <a href={data.artistWikidata_URL} target="_blank" rel="noreferrer">
//               (wiki)
//             </a>
//           )}
//           <br />
//           <strong>Credit Line:</strong> {data.creditLine || 'N/A'}
//           <br />
//           <strong>Dimensions:</strong> {data.dimensions || 'N/A'}
//         </Card.Text>

//         <Button
//           variant={showAdded ? 'primary' : 'outline-primary'}
//           onClick={favouritesClicked}
//         >
//           {showAdded ? '+ Favourite (added)' : '+ Favourite'}
//         </Button>
//       </Card.Body>
//     </Card>
//   );
// }


import useSWR from 'swr';
import Error from 'next/error';
import { Card, Button } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { useEffect, useState } from 'react';
import { addToFavourites, removeFromFavourites } from '@/lib/userData';

export default function ArtworkCardDetail({ objectID }) {
  const { data, error } = useSWR(
    objectID ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}` : null
  );

  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  // Always compare as strings (DB returns strings)
  useEffect(() => {
    const idStr = String(objectID);
    setShowAdded(!!favouritesList?.includes(idStr));
  }, [favouritesList, objectID]);

  const favouritesClicked = async () => {
    const idStr = String(objectID);
    if (showAdded) {
      setFavouritesList(await removeFromFavourites(idStr));
    } else {
      setFavouritesList(await addToFavourites(idStr));
    }
  };

  if (error) return <Error statusCode={404} />;
  if (!data) return null;

  return (
    <Card>
      {data.primaryImage && <Card.Img variant="top" src={data.primaryImage} />}
      <Card.Body>
        <Card.Title>{data.title || "N/A"}</Card.Title>
        <Card.Text>
          <strong>Date:</strong> {data.objectDate || "N/A"}<br />
          <strong>Classification:</strong> {data.classification || "N/A"}<br />
          <strong>Medium:</strong> {data.medium || "N/A"}<br /><br />
          <strong>Artist:</strong> {data.artistDisplayName || "N/A"}{" "}
          {data.artistWikidata_URL && (
            <a href={data.artistWikidata_URL} target="_blank" rel="noreferrer">(wiki)</a>
          )}<br />
          <strong>Credit Line:</strong> {data.creditLine || "N/A"}<br />
          <strong>Dimensions:</strong> {data.dimensions || "N/A"}
        </Card.Text>

        <Button
          variant={showAdded ? 'primary' : 'outline-primary'}
          onClick={favouritesClicked}
        >
          {showAdded ? '+ Favourite (added)' : '+ Favourite'}
        </Button>
      </Card.Body>
    </Card>
  );
}
