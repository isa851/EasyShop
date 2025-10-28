interface ClientIdProps {
    clientId: number
}

export default function ClientId: ({params}) {
  return (
    <div>
      <h1>Client Id page</h1>
      <p>{params.clientId}</p>
    </div>
  );
}




