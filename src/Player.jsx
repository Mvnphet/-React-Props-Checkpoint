import { Card } from 'react-bootstrap';

const Player = ({ name = "Unknown Player", team = "Unknown Team", nationality = "Unknown", jerseyNumber = 0, age = 0, image = "https://via.placeholder.com/300" }) => {
  const cardStyle = {
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    height: '100%'
  };

  const imageStyle = {
    height: '250px',
    objectFit: 'cover'
  };

  return (
    <Card
      style={cardStyle}
      className="shadow-sm"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <Card.Img variant="top" src={image} style={imageStyle} />
      <Card.Body>
        <Card.Title className="fw-bold text-primary">{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team}<br />
          <strong>Nationality:</strong> {nationality}<br />
          <strong>Jersey Number:</strong> {jerseyNumber}<br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
