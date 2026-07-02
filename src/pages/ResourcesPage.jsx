import { resourceGroups } from '../data/resources.js'
import { Icon } from '../lib/icons.jsx'

export function ResourcesPage() {
  return (
    <div className="content content--wide">
      <section className="hero" style={{ paddingBottom: 10 }}>
        <span className="hero__eyebrow">
          <Icon name="book" size={13} />
          Curated, not exhaustive
        </span>
        <h1>
          The <span className="grad">resource library</span>
        </h1>
        <p className="hero__lede">
          Sixteen links that cover 99% of what you will need alongside the curriculum — official
          docs, daily references, practice targets and tooling. Everything opens in a new tab.
        </p>
      </section>

      {resourceGroups.map((group) => (
        <section className="sect" key={group.id} style={{ marginTop: 34 }}>
          <div className="sect__head">
            <h2 className="sect__title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: `var(--${group.color})`, display: 'inline-flex' }}>
                <Icon name={group.icon} size={19} />
              </span>
              {group.title}
            </h2>
            <span className="sect__sub">{group.blurb}</span>
          </div>
          <div className="resgrid">
            {group.items.map((item) => (
              <a
                key={item.title}
                className="card rescard"
                href={item.url}
                target="_blank"
                rel="noreferrer"
                style={{ '--mc': `var(--${item.color})` }}
              >
                <span className="rescard__icon">
                  <Icon name={item.icon} size={19} />
                </span>
                <span>
                  <span className="rescard__title">
                    {item.title}
                    <Icon name="external" size={12} />
                  </span>
                  <p className="rescard__desc">{item.desc}</p>
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
