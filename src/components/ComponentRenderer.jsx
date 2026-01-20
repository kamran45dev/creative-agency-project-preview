import { Accordion } from 'react-bootstrap'

export default function ComponentRenderer({ component }) {
  const { type, props } = component

  switch (type) {
    case 'hero':
      return (
        <div className={`text-${props.textAlign} py-5 bg-${props.bgColor} text-white`}>
          <div className="container">
            <h1>{props.title}</h1>
            <p className="lead">{props.subtitle}</p>
            <a href={props.buttonLink} className="btn btn-light btn-lg">{props.buttonText}</a>
          </div>
        </div>
      )

    case 'navbar':
      return (
        <nav className={`navbar navbar-expand-lg navbar-${props.textColor} bg-${props.bgColor}`}>
          <div className="container-fluid">
            <span className="navbar-brand">{props.brandName}</span>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <div className="navbar-nav">
                {props.links.map((link, i) => (
                  <a key={i} className="nav-link" href={link.url}>{link.text}</a>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )

    case 'features':
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-4">{props.title}</h2>
          <div className="row">
            {props.items.map((item, i) => (
              <div key={i} className="col-md-4 text-center mb-3">
                <div className="display-4">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'cta':
      return (
        <div className={`text-center py-5 bg-${props.bgColor} text-white`}>
          <div className="container">
            <h2>{props.title}</h2>
            {props.subtitle && <p className="lead">{props.subtitle}</p>}
            <a href={props.buttonLink} className="btn btn-light btn-lg mt-3">{props.buttonText}</a>
          </div>
        </div>
      )

    case 'footer':
      return (
        <footer className={`bg-${props.bgColor} text-white text-center py-3`}>
          <div className="container">
            <p className="mb-2">{props.text}</p>
            <div>
              {props.links.map((link, i) => (
                <a key={i} href={link.url} className="text-white me-3">{link.text}</a>
              ))}
            </div>
          </div>
        </footer>
      )

    case 'text':
      const textSizeClass = props.size === 'large' ? 'h2' : props.size === 'small' ? 'small' : ''
      return (
        <div className={`container text-${props.align} ${textSizeClass} my-3`}>
          <p>{props.content}</p>
        </div>
      )

    case 'image':
      return (
        <div className={`container text-${props.align} my-3`}>
          <img src={props.src} alt={props.alt} style={{ width: props.width }} className="img-fluid" />
        </div>
      )

    case 'contact_form':
      return (
        <div className="py-5">
          <div className="container" style={{ maxWidth: '600px' }}>
            <h2 className="text-center mb-3">{props.title}</h2>
            <p className="text-center text-muted mb-4">{props.subtitle}</p>
            <form>
              {props.fields.map((field, i) => (
                <div key={i} className="mb-3">
                  <label className="form-label">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea className="form-control" placeholder={field.placeholder} rows="4" required={field.required}></textarea>
                  ) : (
                    <input type={field.type} className="form-control" placeholder={field.placeholder} required={field.required} />
                  )}
                </div>
              ))}
              <button type="submit" className="btn btn-primary w-100">{props.buttonText}</button>
            </form>
          </div>
        </div>
      )

    case 'testimonials':
      return (
        <div className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-5">{props.title}</h2>
            <div className="row">
              {props.items.map((item, i) => (
                <div key={i} className="col-md-4 mb-3">
                  <div className="card h-100">
                    <div className="card-body text-center">
                      <div className="display-1 mb-3">{item.avatar}</div>
                      <p className="card-text">"{item.text}"</p>
                      <h6 className="card-title mb-0">{item.name}</h6>
                      <small className="text-muted">{item.role}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'pricing':
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-5">{props.title}</h2>
          <div className="row justify-content-center">
            {props.plans.map((plan, i) => (
              <div key={i} className="col-md-4 mb-3">
                <div className={`card h-100 ${plan.highlighted ? 'border-primary shadow' : ''}`}>
                  <div className="card-body text-center">
                    {plan.highlighted && <span className="badge bg-primary mb-2">Popular</span>}
                    <h4 className="card-title">{plan.name}</h4>
                    <h2 className="my-3">
                      {plan.price}
                      <small className="text-muted">{plan.period}</small>
                    </h2>
                    <ul className="list-unstyled">
                      {plan.features.map((feature, fi) => (
                        <li key={fi} className="mb-2">✓ {feature}</li>
                      ))}
                    </ul>
                    <button className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-outline-primary'} w-100 mt-3`}>
                      Choose Plan
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'gallery':
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-4">{props.title}</h2>
          <div className="row">
            {props.images.map((img, i) => (
              <div key={i} className={`col-md-${12 / props.columns} mb-3`}>
                <img src={img.src} alt={img.alt} className="img-fluid rounded" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'video':
      const paddingBottom = props.aspectRatio === '16:9' ? '56.25%' : '75%'
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-4">{props.title}</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ position: 'relative', paddingBottom, height: 0, overflow: 'hidden' }}>
              <iframe
                src={props.videoUrl}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )

    case 'faq':
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-4">{props.title}</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Accordion>
              {props.items.map((item, i) => (
                <Accordion.Item key={i} eventKey={i.toString()}>
                  <Accordion.Header>{item.question}</Accordion.Header>
                  <Accordion.Body>{item.answer}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      )

    case 'cards':
      return (
        <div className="py-5 container">
          <h2 className="text-center mb-5">{props.title}</h2>
          <div className="row">
            {props.items.map((item, i) => (
              <div key={i} className={`col-md-${12 / props.columns} mb-3`}>
                <div className="card h-100 text-center">
                  <div className="card-body">
                    <div className="display-3 mb-3">{item.icon}</div>
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'team':
      return (
        <div className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-5">{props.title}</h2>
            <div className="row justify-content-center">
              {props.members.map((member, i) => (
                <div key={i} className="col-md-4 mb-4">
                  <div className="card text-center h-100">
                    <img src={member.image} alt={member.name} className="card-img-top rounded-circle mx-auto mt-3" style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                    <div className="card-body">
                      <h5 className="card-title">{member.name}</h5>
                      <p className="text-muted">{member.role}</p>
                      <p className="card-text small">{member.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    default:
      return <div>Unknown component: {type}</div>
  }
}