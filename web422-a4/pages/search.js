// import { useForm } from 'react-hook-form';
// import { useRouter } from 'next/router';
// import { Form, Button } from 'react-bootstrap';
// import { useAtom } from 'jotai';
// import { searchHistoryAtom } from '@/store'; // ✅ Import atom

// export default function AdvancedSearch() {
//   const { register, handleSubmit, formState: { errors } } = useForm();
//   const router = useRouter();

//   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom); // ✅ Use atom

//   const submitForm = (data) => {
//     let queryString = `searchBy=true`;

//     if (data.geoLocation) queryString += `&geoLocation=${data.geoLocation}`;
//     if (data.medium) queryString += `&medium=${data.medium}`;
//     queryString += `&isOnView=${data.isOnView}`;
//     queryString += `&isHighlight=${data.isHighlight}`;
//     queryString += `&q=${data.q}`;

//     setSearchHistory(current => [...current, queryString]); // ✅ Add to history
//     router.push(`/artwork?${queryString}`);
//   };

//   return (
//     <Form onSubmit={handleSubmit(submitForm)}>
//       <Form.Group className="mb-3">
//         <Form.Label>Search Query</Form.Label>
//         <Form.Control
//           type="text"
//           {...register("q", { required: true })}
//           className={errors.q ? "is-invalid" : ""}
//         />
//       </Form.Group>

//       <Form.Group className="mb-3">
//         <Form.Label>Geo Location</Form.Label>
//         <Form.Control type="text" {...register("geoLocation")} />
//       </Form.Group>

//       <Form.Group className="mb-3">
//         <Form.Label>Medium</Form.Label>
//         <Form.Control type="text" {...register("medium")} />
//       </Form.Group>

//       <Form.Group className="mb-3">
//         <Form.Check
//           type="checkbox"
//           label="Currently On View"
//           {...register("isOnView")}
//         />
//       </Form.Group>

//       <Form.Group className="mb-3">
//         <Form.Check
//           type="checkbox"
//           label="Featured Highlight"
//           {...register("isHighlight")}
//         />
//       </Form.Group>

//       <Button type="submit">Search</Button>
//     </Form>
//   );
// }


import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Form, Button } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { addToHistory } from '@/lib/userData'; // ✅ NEW

export default function AdvancedSearch() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  const [, setSearchHistory] = useAtom(searchHistoryAtom); // ✅ only setter needed

  // ✅ Make async for API integration
  async function submitForm(data) {
    let queryString = `searchBy=true`;

    if (data.geoLocation) queryString += `&geoLocation=${data.geoLocation}`;
    if (data.medium) queryString += `&medium=${data.medium}`;
    queryString += `&isOnView=${data.isOnView}`;
    queryString += `&isHighlight=${data.isHighlight}`;
    queryString += `&q=${data.q}`;

    // ✅ Save to API & update atom
    setSearchHistory(await addToHistory(queryString));

    router.push(`/artwork?${queryString}`);
  }

  return (
    <Form onSubmit={handleSubmit(submitForm)}>
      <Form.Group className="mb-3">
        <Form.Label>Search Query</Form.Label>
        <Form.Control
          type="text"
          {...register("q", { required: true })}
          className={errors.q ? "is-invalid" : ""}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Geo Location</Form.Label>
        <Form.Control type="text" {...register("geoLocation")} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Medium</Form.Label>
        <Form.Control type="text" {...register("medium")} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Check
          type="checkbox"
          label="Currently On View"
          {...register("isOnView")}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Check
          type="checkbox"
          label="Featured Highlight"
          {...register("isHighlight")}
        />
      </Form.Group>

      <Button type="submit">Search</Button>
    </Form>
  );
}



