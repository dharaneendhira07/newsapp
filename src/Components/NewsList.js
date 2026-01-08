
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const NewsList = ({title,description,src,url}) => {
  return (
     <Card className='card bg-dark text-light mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ minwidth: '100px' }}>
      <Card.Img variant="top" src={src} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>    
        <Card.Text>
         {description}
       
        </Card.Text>
        <Button variant="primary" href={url}>Read more</Button>
      </Card.Body>
    </Card>
  )
}

export default NewsList