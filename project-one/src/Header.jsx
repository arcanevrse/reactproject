function Heading({ name }) {
  return (
    <>
      <h1 className="flex items-center justify-center font-extrabold pt-4 text-3xl ">
        {name}
      </h1>
    </>
  );
}

export function Header() {
  return (
    <>
      <Heading name="My project Cards" />
    </>
  );
}
