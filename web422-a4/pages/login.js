import { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { useAtom } from "jotai";
import { favouritesAtom, searchHistoryAtom } from "@/store";
import { authenticateUser } from "@/lib/authenticate";
import { getFavourites, getHistory } from "@/lib/userData";

export default function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [warning, setWarning] = useState(null);
  const [, setFavs] = useAtom(favouritesAtom);
  const [, setHist] = useAtom(searchHistoryAtom);

  async function handleSubmit(e){
    e.preventDefault();
    setWarning(null);
    try {
      await authenticateUser(userName, password);
      try {
        setFavs(await getFavourites());
        setHist(await getHistory());
      } catch {}
      console.log("Login successful");
      // Redirect to favourites page
      window.location.href = "/favourites"; // soft redirect
      //window.location.assign("/favourites"); // hard redirect
    } catch (err) {
      setWarning(err.message || "Login failed");
    }
  }

  return (
    <Card bg="light">
      <Card.Body>
        <h2 className="mb-3">Login</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="loginUserName">
            <Form.Label>User Name</Form.Label>
            <Form.Control type="text" value={userName} onChange={(e)=>setUserName(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="loginPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </Form.Group>
          {warning && <Alert variant="danger">{warning}</Alert>}
          <Button type="submit">Login</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
