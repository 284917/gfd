export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'system-ui, sans-serif', background: '#14102a', color: '#fff', textAlign: 'center', padding: 24 }}>
      <div>
        <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
        <p style={{ opacity: 0.7 }}>Такой страницы нет</p>
        <a href="/" style={{ color: '#5fe3e9', fontWeight: 700 }}>На главную</a>
      </div>
    </main>
  );
}
