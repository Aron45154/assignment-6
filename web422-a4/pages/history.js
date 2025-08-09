// import { useAtom } from 'jotai';
// import { searchHistoryAtom } from '@/store';
// import { useRouter } from 'next/router';
// import { Card, ListGroup, Button } from 'react-bootstrap';
// import styles from '@/styles/History.module.css'; // ✅ create this in next step
// import { useEffect, useState } from 'react';

// export default function History() {
//   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
//   const router = useRouter();
//   const [parsedHistory, setParsedHistory] = useState([]);

//   useEffect(() => {
//     const history = [];

//     searchHistory.forEach((h) => {
//       const params = new URLSearchParams(h);
//       const entries = params.entries();
//       history.push(Object.fromEntries(entries));
//     });

//     setParsedHistory(history);
//   }, [searchHistory]);

//   function historyClicked(e, index) {
//     router.push(`/artwork?${searchHistory[index]}`);
//   }

//   function removeHistoryClicked(e, index) {
//     e.stopPropagation();
//     setSearchHistory((current) => {
//       const updated = [...current];
//       updated.splice(index, 1);
//       return updated;
//     });
//   }

//   if (parsedHistory.length === 0) {
//     return (
//       <Card>
//         <Card.Body>
//           <Card.Text>Nothing Here. Try searching for some artwork.</Card.Text>
//         </Card.Body>
//       </Card>
//     );
//   }

//   return (
//     <ListGroup>
//       {parsedHistory.map((item, index) => (
//         <ListGroup.Item
//           key={index}
//           className={styles.historyListItem}
//           onClick={(e) => historyClicked(e, index)}
//         >
//           {Object.keys(item).map((key) => (
//             <span key={key}>
//               {key}: <strong>{item[key]}</strong>&nbsp;
//             </span>
//           ))}
//           <Button
//             className="float-end"
//             variant="danger"
//             size="sm"
//             onClick={(e) => removeHistoryClicked(e, index)}
//           >
//             &times;
//           </Button>
//         </ListGroup.Item>
//       ))}
//     </ListGroup>
//   );
// }



import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { useRouter } from 'next/router';
import { Card, ListGroup, Button } from 'react-bootstrap';
import styles from '@/styles/History.module.css';
import { useEffect, useState } from 'react';
import { removeFromHistory } from '@/lib/userData'; // ✅ NEW

export default function History() {
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();
  const [parsedHistory, setParsedHistory] = useState([]);

  // ✅ Loading guard to avoid flicker
  if (!searchHistory) return null;

  useEffect(() => {
    const history = [];

    searchHistory.forEach((h) => {
      const params = new URLSearchParams(h);
      const entries = params.entries();
      history.push(Object.fromEntries(entries));
    });

    setParsedHistory(history);
  }, [searchHistory]);

  function historyClicked(e, index) {
    router.push(`/artwork?${searchHistory[index]}`);
  }

  // ✅ Make async & update via API
  async function removeHistoryClicked(e, index) {
    e.stopPropagation();
    setSearchHistory(await removeFromHistory(searchHistory[index]));
  }

  if (parsedHistory.length === 0) {
    return (
      <Card>
        <Card.Body>
          <Card.Text>Nothing Here. Try searching for some artwork.</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <ListGroup>
      {parsedHistory.map((item, index) => (
        <ListGroup.Item
          key={index}
          className={styles.historyListItem}
          onClick={(e) => historyClicked(e, index)}
        >
          {Object.keys(item).map((key) => (
            <span key={key}>
              {key}: <strong>{item[key]}</strong>&nbsp;
            </span>
          ))}
          <Button
            className="float-end"
            variant="danger"
            size="sm"
            onClick={(e) => removeHistoryClicked(e, index)}
          >
            &times;
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
