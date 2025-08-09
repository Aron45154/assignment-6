// import { useRouter } from 'next/router';
// import useSWR from 'swr';
// import { useEffect, useState } from 'react';
// import { Row, Col, Pagination, Card } from 'react-bootstrap';
// import ArtworkCard from '@/components/ArtworkCard';
// import Error from 'next/error';
// import validObjectIDList from '@/public/data/validObjectIDList.json';


// const PER_PAGE = 12;

// export default function Artwork() {
//   const router = useRouter();
//   const [artworkList, setArtworkList] = useState([]);
//   const [page, setPage] = useState(1);

//   // get full query string (without /artwork?)
//   let finalQuery = router.asPath.split('?')[1];

//   const { data, error } = useSWR(
//     `https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}`
//   );

//   useEffect(() => {
//     if (data?.objectIDs?.length > 0) {
//       let results = [];
//       for (let i = 0; i < data.objectIDs.length; i += PER_PAGE) {
//         const chunk = data.objectIDs.slice(i, i + PER_PAGE);
//         results.push(chunk);
//       }
//       setArtworkList(results);
//       setPage(1);
//     } else {
//       setArtworkList([]);
//     }
//   }, [data]);

//   function previousPage() {
//     if (page > 1) setPage(page - 1);
//   }

//   function nextPage() {
//     if (page < artworkList.length) setPage(page + 1);
//   }

//   if (error) return <Error statusCode={404} />;
//   if (!data) return null;

//   return (
//     <>
//       {artworkList.length > 0 ? (
//         <>
//           <Row className="gy-4">
//             {artworkList[page - 1].map(objectID => (
//               <Col lg={3} key={objectID}>
//                 <ArtworkCard objectID={objectID} />
//               </Col>
//             ))}
//           </Row>
//           <Row className="mt-4">
//             <Col className="d-flex justify-content-center">
//               <Pagination>
//                 <Pagination.Prev onClick={previousPage} />
//                 <Pagination.Item>{page}</Pagination.Item>
//                 <Pagination.Next onClick={nextPage} />
//               </Pagination>
//             </Col>
//           </Row>
//         </>
//       ) : (
//         <Card>
//           <Card.Body>
//             <h4>Nothing Here</h4>
//             <p>Try searching for something else.</p>
//           </Card.Body>
//         </Card>
//       )}
//     </>
//   );
// }

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { Row, Col, Pagination } from 'react-bootstrap';
import ArtworkCard from '@/components/ArtworkCard';
import validObjectIDList from '@/public/data/validObjectIDList.json';
import { useRouter } from 'next/router';

const PER_PAGE = 12;

export default function Artwork() {
  const [artworkList, setArtworkList] = useState([]);
  const [page, setPage] = useState(1);
  const router = useRouter();

  let finalQuery = router.asPath.split('?')[1];

  const { data, error } = useSWR(
    finalQuery ? `https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}` : null
  );

  useEffect(() => {
    if (data && data.objectIDs && validObjectIDList?.objectIDs?.length > 0) {
      let filteredResults = validObjectIDList.objectIDs.filter(id =>
        data.objectIDs.includes(id)
      );

      let results = [];
      for (let i = 0; i < filteredResults.length; i += PER_PAGE) {
        const chunk = filteredResults.slice(i, i + PER_PAGE);
        results.push(chunk);
      }

      setArtworkList(results);
      setPage(1);
    } else {
      setArtworkList([]);
    }
  }, [data]);

  function previousPage() {
    if (page > 1) setPage(page - 1);
  }

  function nextPage() {
    if (page < artworkList.length) setPage(page + 1);
  }

  if (error) return <div>Failed to load</div>;
  if (!data) return null;

  return (
    <>
      {artworkList.length > 0 ? (
        <>
          <Row className="gy-4">
            {artworkList[page - 1].map(currentObjectID => (
              <Col lg={3} key={currentObjectID}>
                <ArtworkCard objectID={currentObjectID} />
              </Col>
            ))}
          </Row>
          <Row className="mt-4">
            <Col>
              <Pagination>
                <Pagination.Prev onClick={previousPage} />
                <Pagination.Item>{page}</Pagination.Item>
                <Pagination.Next onClick={nextPage} />
              </Pagination>
            </Col>
          </Row>
        </>
      ) : (
        <div>Nothing Here Try Searching for Something</div>
      )}
    </>
  );
}
