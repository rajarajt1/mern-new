import { Icon } from '../lib/icons.jsx'

export function NotFound() {
  return (
    <div className="content">
      <div className="notfound">
        <h1>404</h1>
        <p>That page doesn’t exist — a perfect excuse to practice reading routes.</p>
        <a className="btn btn--primary" href="#/">
          <Icon name="home" size={15} />
          Back to the guide
        </a>
      </div>
    </div>
  )
}
