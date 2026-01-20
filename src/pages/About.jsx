import ComponentRenderer from '../components/ComponentRenderer'

const components = [
  {
    "id": "navbar-1768930823209-0",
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
          "text": "About",
          "url": "/about"
        }
      ]
    }
  },
  {
    "id": "text-1768930823209-1",
    "type": "text",
    "props": {
      "content": "About Us",
      "size": "large",
      "align": "center"
    }
  },
  {
    "id": "team-1768930823209-2",
    "type": "team",
    "props": {
      "title": "Meet Our Team",
      "members": [
        {
          "name": "John Doe",
          "role": "Creative Director",
          "image": "https://i.pravatar.cc/300?img=12",
          "bio": "Visionary leader"
        },
        {
          "name": "Jane Smith",
          "role": "Lead Designer",
          "image": "https://i.pravatar.cc/300?img=45",
          "bio": "Design expert"
        }
      ]
    }
  },
  {
    "id": "footer-1768930823209-3",
    "type": "footer",
    "props": {
      "text": "© 2024 CreativeAgency",
      "bgColor": "dark",
      "links": []
    }
  }
]

export default function About() {
  return (
    <div>
      {components.map((component, index) => (
        <ComponentRenderer key={index} component={component} />
      ))}
    </div>
  )
}