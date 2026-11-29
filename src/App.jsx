export default function App() {
  return (
    <main className="coming-soon">
      <h1>
        <img
          className="logo"
          src="/assets/branding/logo/studio-chawla-logo.svg"
          alt="Studio Chawla — Architecture | Interiors"
          width="800"
          height="770"
        />
      </h1>
      <div className="rule" />
      <p>Something beautiful is coming soon.</p>
      <footer>&copy; {new Date().getFullYear()} Studio Chawla</footer>
    </main>
  )
}
