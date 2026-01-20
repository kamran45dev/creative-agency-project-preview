import ComponentRenderer from '../components/ComponentRenderer'

const components = [
  {
    "id": "navbar-1768930823167-0",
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
        }
      ]
    }
  },
  {
    "id": "text-1768930823167-1",
    "type": "text",
    "props": {
      "content": "Our Portfolio",
      "size": "large",
      "align": "center"
    }
  },
  {
    "id": "gallery-1768930823167-2",
    "type": "gallery",
    "props": {
      "title": "All Projects",
      "images": [
        {
          "src": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
          "alt": "P1"
        },
        {
          "src": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
          "alt": "P2"
        },
        {
          "src": "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=300&fit=crop",
          "alt": "P3"
        },
        {
          "src": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=300&fit=crop",
          "alt": "P4"
        }
      ],
      "columns": 2
    }
  },
  {
    "id": "footer-1768930823167-3",
    "type": "footer",
    "props": {
      "text": "© 2024 CreativeAgency",
      "bgColor": "dark",
      "links": []
    }
  }
]

export default function Portfolio() {
  return (
    <div>
      {components.map((component, index) => (
        <ComponentRenderer key={index} component={component} />
      ))}
    </div>
  )
}