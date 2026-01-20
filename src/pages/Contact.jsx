import ComponentRenderer from '../components/ComponentRenderer'

const components = [
  {
    "id": "navbar-1768930823249-0",
    "type": "navbar",
    "props": {
      "brandName": "CreativeAgency",
      "bgColor": "light",
      "textColor": "dark",
      "links": [
        {
          "text": "Home",
          "url": "/"
        },
        {
          "text": "Contact",
          "url": "/contact"
        }
      ]
    }
  },
  {
    "id": "contact_form-1768930823249-1",
    "type": "contact_form",
    "props": {
      "title": "Let's Talk",
      "subtitle": "Tell us about your project",
      "buttonText": "Send",
      "fields": [
        {
          "type": "text",
          "label": "Name",
          "placeholder": "Your name",
          "required": true
        },
        {
          "type": "email",
          "label": "Email",
          "placeholder": "your@email.com",
          "required": true
        },
        {
          "type": "textarea",
          "label": "Project Details",
          "placeholder": "Describe your project",
          "required": true
        }
      ]
    }
  },
  {
    "id": "footer-1768930823249-2",
    "type": "footer",
    "props": {
      "text": "© 2024 CreativeAgency",
      "bgColor": "dark",
      "links": []
    }
  }
]

export default function Contact() {
  return (
    <div>
      {components.map((component, index) => (
        <ComponentRenderer key={index} component={component} />
      ))}
    </div>
  )
}