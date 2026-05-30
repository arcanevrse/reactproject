function Card({ title, name, description, stack = ["No stack"], isLive }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3.5 mt-3 p-4 border flex-wrap">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex flex-col gap-2">
        <h3 className="font-medium">{name}</h3>
        <p>{description}</p>
        <p>
          {stack.map((s) => (
            <span>{s}</span>
          ))}
        </p>
        <p className="text-center">
          {isLive ? (
            <p className="text-green-600">Live</p>
          ) : (
            <p className="text-gray-800">In devlopment</p>
          )}
        </p>
      </div>
    </div>
  );
}

export function App() {
  return (
    <div className="flex">
      <Card
        title="About"
        name="DakOS"
        description="Web Developer And Designer"
        stack={[" React", " Photoshop", " Affinty", " Tailwind"]}
        isLive={true}
      />
      <Card
        title="About"
        name="Arcanevrse"
        description="Development And Design Agency"
        stack={[" React", " Photoshop", " Affinty", " Tailwind"]}
        isLive={false}
      />
      <Card
        title="About"
        name="Emma"
        description="Founder of DakOS and Arcanvrse"
        isLive={true}
      />
    </div>
  );
}
