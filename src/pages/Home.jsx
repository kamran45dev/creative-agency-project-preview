import ComponentRenderer from '../components/ComponentRenderer'

const components = [
  {
    "id": "navbar-1768930823121-0",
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
          "text": "Portfolio",
          "url": "/portfolio"
        },
        {
          "text": "About",
          "url": "/about"
        },
        {
          "text": "Contact",
          "url": "/contact"
        }
      ]
    }
  },
  {
    "id": "hero-1768930823121-1",
    "type": "hero",
    "props": {
      "title": "We Create Amazing Experiences",
      "subtitle": "Your vision, our expertise",
      "buttonText": "View Our Work",
      "buttonLink": "#",
      "bgColor": "dark",
      "textAlign": "center"
    }
  },
  {
    "id": "gallery-1768930823121-2",
    "type": "gallery",
    "props": {
      "title": "Recent Projects",
      "images": [
        {
          "src": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
          "alt": "Project 1"
        },
        {
          "src": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
          "alt": "Project 2"
        },
        {
          "src": "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=300&fit=crop",
          "alt": "Project 3"
        }
      ],
      "columns": 3
    }
  },
  {
    "id": "cta-1768930823121-3",
    "type": "cta",
    "props": {
      "title": "Let's Work Together",
      "subtitle": "",
      "buttonText": "Start a Project",
      "buttonLink": "#",
      "bgColor": "dark"
    }
  },
  {
    "id": "footer-1768930823121-4",
    "type": "footer",
    "props": {
      "text": "© 2024 CreativeAgency",
      "bgColor": "dark",
      "links": []
    }
  }
]

export default function Home() {
  return (
    <div>
      {components.map((component, index) => (
        <ComponentRenderer key={index} component={component} />
      ))}
    </div>
  )
}