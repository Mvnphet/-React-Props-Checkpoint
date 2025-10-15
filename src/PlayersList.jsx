import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player.jsx';
import players from './players.jsx';

const PlayersList = () => {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-5 fw-bold text-dark">FIFA Players</h1>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {players.map((player, index) => (
          <Col key={index}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
