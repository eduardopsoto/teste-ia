const names = [
  'Eduardo',
  'Webmaster',
  'Criador de conteúdo',
  'Inteligência artificial',
];

export default function Home() {
  return (
    <main className="container">
      <ul className="name-list">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
