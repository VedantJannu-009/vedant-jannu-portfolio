export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__frame cli-shell">
        <header className="not-found__bar">
          <span>vedant@portfolio</span>
          <span>~/unknown-route</span>
          <span>tty1</span>
        </header>

        <div className="not-found__body">
          <p className="not-found__command">
            <span aria-hidden="true">$</span> cd /this-page
          </p>
          <p className="not-found__error">cd: /this-page: No such file or directory</p>
          <h1>command not found: 404</h1>
          <p>The console only serves one page. Return to the root session.</p>
          <a href="/" data-cli-command="home">
            open /
          </a>
        </div>

        <footer className="not-found__foot">process exited with code 1 · exit 1</footer>
      </div>
    </main>
  );
}
